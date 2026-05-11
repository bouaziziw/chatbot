import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import ErrorBanner from '../components/Chat/ErrorBanner';
import chatReducer from '../store/chatSlice';

function renderWithStore(error: string | null) {
  const store = configureStore({
    reducer: { chat: chatReducer },
    preloadedState: {
      chat: { messages: [], sessionId: 's1', isLoading: false, error },
    },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <ErrorBanner />
      </Provider>,
    ),
  };
}

describe('ErrorBanner', () => {
  it('renders nothing when there is no error', () => {
    const { container } = renderWithStore(null);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the error message', () => {
    renderWithStore('Network error');
    expect(screen.getByTestId('error-banner')).toBeInTheDocument();
    expect(screen.getByText('Network error')).toBeInTheDocument();
  });

  it('clears error on dismiss click', () => {
    const { store } = renderWithStore('Some error');
    fireEvent.click(screen.getByLabelText('Dismiss error'));
    expect(store.getState().chat.error).toBeNull();
  });
});
