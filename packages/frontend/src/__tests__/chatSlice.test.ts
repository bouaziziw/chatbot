import { configureStore } from '@reduxjs/toolkit';
import chatReducer, {
  clearError,
  clearMessages,
  sendMessage,
  fetchMessages,
} from '../store/chatSlice';
import { chatApi } from '../services/chatApi';

jest.mock('../services/chatApi');

const mockChatApi = chatApi as jest.Mocked<typeof chatApi>;

function makeStore() {
  return configureStore({ reducer: { chat: chatReducer } });
}

const MOCK_USER_MSG = {
  id: 'u1',
  content: 'hello',
  role: 'user' as const,
  sessionId: 'sess-1',
  createdAt: new Date().toISOString(),
};

const MOCK_BOT_MSG = {
  id: 'b1',
  content: 'Hello! How can I assist?',
  role: 'bot' as const,
  sessionId: 'sess-1',
  createdAt: new Date().toISOString(),
};

describe('chatSlice reducers', () => {
  it('clearError sets error to null', () => {
    const store = makeStore();
    store.dispatch({ type: 'chat/sendMessage/rejected', payload: 'oops', error: { message: 'oops' } });
    store.dispatch(clearError());
    expect(store.getState().chat.error).toBeNull();
  });

  it('clearMessages empties the messages array', () => {
    const store = makeStore();
    store.dispatch({ type: 'chat/sendMessage/fulfilled', payload: { userMessage: MOCK_USER_MSG, botMessage: MOCK_BOT_MSG } });
    store.dispatch(clearMessages());
    expect(store.getState().chat.messages).toHaveLength(0);
  });
});

describe('chatSlice thunks', () => {
  afterEach(() => jest.clearAllMocks());

  it('sendMessage/fulfilled appends user and bot messages', async () => {
    mockChatApi.sendMessage.mockResolvedValue({ userMessage: MOCK_USER_MSG, botMessage: MOCK_BOT_MSG });

    const store = makeStore();
    await store.dispatch(sendMessage({ content: 'hello', sessionId: 'sess-1' }));

    const { messages, isLoading, error } = store.getState().chat;
    expect(messages).toHaveLength(2);
    expect(messages[0].role).toBe('user');
    expect(messages[1].role).toBe('bot');
    expect(isLoading).toBe(false);
    expect(error).toBeNull();
  });

  it('sendMessage/rejected sets error state', async () => {
    mockChatApi.sendMessage.mockRejectedValue(new Error('Network error'));

    const store = makeStore();
    await store.dispatch(sendMessage({ content: 'hello', sessionId: 'sess-1' }));

    const { error, isLoading } = store.getState().chat;
    expect(error).toBe('Network error');
    expect(isLoading).toBe(false);
  });

  it('sendMessage/pending sets isLoading to true', () => {
    mockChatApi.sendMessage.mockReturnValue(new Promise(() => {}));

    const store = makeStore();
    store.dispatch(sendMessage({ content: 'hello', sessionId: 'sess-1' }));

    expect(store.getState().chat.isLoading).toBe(true);
  });

  it('fetchMessages/fulfilled sets messages', async () => {
    mockChatApi.getMessages.mockResolvedValue({ messages: [MOCK_USER_MSG, MOCK_BOT_MSG] });

    const store = makeStore();
    await store.dispatch(fetchMessages('sess-1'));

    expect(store.getState().chat.messages).toHaveLength(2);
  });
});
