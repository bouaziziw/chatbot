import request from 'supertest';
import app from '../app';
import * as messageService from '../services/message.service';

jest.mock('../services/message.service');

const mockProcess = messageService.processMessage as jest.Mock;
const mockGetSession = messageService.getSessionMessages as jest.Mock;

describe('POST /api/messages', () => {
  const sessionId = 'test-session-123';

  beforeEach(() => {
    mockProcess.mockResolvedValue({
      userMessage: {
        id: 'u1',
        content: 'hello',
        role: 'user',
        sessionId,
        createdAt: new Date().toISOString(),
      },
      botMessage: {
        id: 'b1',
        content: 'Hello! How can I assist you today?',
        role: 'bot',
        sessionId,
        createdAt: new Date().toISOString(),
      },
    });
  });

  afterEach(() => jest.clearAllMocks());

  it('returns 201 with user and bot messages', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ content: 'hello', sessionId });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('userMessage');
    expect(res.body).toHaveProperty('botMessage');
    expect(res.body.userMessage.content).toBe('hello');
  });

  it('returns 400 when content is missing', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ sessionId });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/content/i);
  });

  it('returns 400 when sessionId is missing', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ content: 'hello' });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/sessionId/i);
  });

  it('returns 400 when content is empty string', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ content: '   ', sessionId });

    expect(res.status).toBe(400);
  });

  it('returns 400 when content exceeds 1000 chars', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ content: 'a'.repeat(1001), sessionId });

    expect(res.status).toBe(400);
  });
});

describe('GET /api/messages/:sessionId', () => {
  const sessionId = 'test-session-123';

  beforeEach(() => {
    mockGetSession.mockResolvedValue([
      { id: 'u1', content: 'hello', role: 'user', sessionId, createdAt: new Date().toISOString() },
      { id: 'b1', content: 'Hello!', role: 'bot', sessionId, createdAt: new Date().toISOString() },
    ]);
  });

  afterEach(() => jest.clearAllMocks());

  it('returns 200 with messages array', async () => {
    const res = await request(app).get(`/api/messages/${sessionId}`);
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('messages');
    expect(Array.isArray(res.body.messages)).toBe(true);
    expect(res.body.messages).toHaveLength(2);
  });
});

describe('GET /health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
