import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import MessageInput from '../components/Chat/MessageInput';
import chatReducer from '../store/chatSlice';
import { chatApi } from '../services/chatApi';

jest.mock('../services/chatApi');

const mockApi = chatApi as jest.Mocked<typeof chatApi>;

function renderWithStore(preloadedState = {}) {
  const store = configureStore({
    reducer: { chat: chatReducer },
    preloadedState,
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <MessageInput />
      </Provider>,
    ),
  };
}

describe('MessageInput', () => {
  afterEach(() => jest.clearAllMocks());

  it('renders textarea and send button', () => {
    renderWithStore();
    expect(screen.getByTestId('message-input')).toBeInTheDocument();
    expect(screen.getByTestId('send-btn')).toBeInTheDocument();
  });

  it('send button is disabled when input is empty', () => {
    renderWithStore();
    expect(screen.getByTestId('send-btn')).toBeDisabled();
  });

  it('send button enables after typing', () => {
    renderWithStore();
    fireEvent.change(screen.getByTestId('message-input'), {
      target: { value: 'hello' },
    });
    expect(screen.getByTestId('send-btn')).not.toBeDisabled();
  });

  it('clears input after sending', async () => {
    mockApi.sendMessage.mockResolvedValue({
      userMessage: { id: 'u1', content: 'hello', role: 'user', sessionId: 's1', createdAt: new Date().toISOString() },
      botMessage: { id: 'b1', content: 'Hi!', role: 'bot', sessionId: 's1', createdAt: new Date().toISOString() },
    });

    renderWithStore();
    const input = screen.getByTestId('message-input');
    fireEvent.change(input, { target: { value: 'hello' } });
    fireEvent.click(screen.getByTestId('send-btn'));

    await waitFor(() => {
      expect(input).toHaveValue('');
    });
  });

  it('send button is disabled when loading', () => {
    renderWithStore({
      chat: {
        messages: [],
        sessionId: 's1',
        isLoading: true,
        error: null,
      },
    });
    expect(screen.getByTestId('send-btn')).toBeDisabled();
  });
});
