import { detectResponse } from '../services/keyword.service';
import prisma from '../config/prisma';

jest.mock('../config/prisma', () => ({
  __esModule: true,
  default: {
    keywordRule: {
      findMany: jest.fn(),
    },
  },
}));

const mockFindMany = prisma.keywordRule.findMany as jest.Mock;

const MOCK_RULES = [
  { id: '1', keywords: ['hello', 'hi', 'hey'], response: 'Hello! How can I assist you today?', createdAt: new Date() },
  { id: '2', keywords: ['price', 'cost', 'pricing'], response: 'Our pricing starts at $9.99/month', createdAt: new Date() },
  { id: '3', keywords: ['help', 'support'], response: "I'm here to help.", createdAt: new Date() },
];

describe('detectResponse', () => {
  beforeEach(() => {
    mockFindMany.mockResolvedValue(MOCK_RULES);
  });

  afterEach(() => jest.clearAllMocks());

  it('returns greeting response for "hello"', async () => {
    const result = await detectResponse('hello there');
    expect(result).toBe('Hello! How can I assist you today?');
  });

  it('is case-insensitive', async () => {
    const result = await detectResponse('HELLO');
    expect(result).toBe('Hello! How can I assist you today?');
  });

  it('returns pricing response for "price"', async () => {
    const result = await detectResponse('what is the price?');
    expect(result).toBe('Our pricing starts at $9.99/month');
  });

  it('returns support response for "help"', async () => {
    const result = await detectResponse('I need help');
    expect(result).toBe("I'm here to help.");
  });

  it('returns fallback for unrecognized input', async () => {
    const result = await detectResponse('random unknown topic');
    expect(result).toContain("not sure");
  });

  it('matches first rule when multiple keywords present', async () => {
    const result = await detectResponse('hello and what is the price?');
    expect(result).toBe('Hello! How can I assist you today?');
  });
});
