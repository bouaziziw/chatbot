import { render, screen } from '@testing-library/react';
import MessageBubble from '../components/Chat/MessageBubble';
import type { Message } from '@mini-chat/shared';

const userMsg: Message = {
  id: 'u1',
  content: 'Hello there!',
  role: 'user',
  sessionId: 's1',
  createdAt: new Date('2024-01-01T10:00:00Z').toISOString(),
};

const botMsg: Message = {
  id: 'b1',
  content: 'Hi! How can I help?',
  role: 'bot',
  sessionId: 's1',
  createdAt: new Date('2024-01-01T10:00:05Z').toISOString(),
};

describe('MessageBubble', () => {
  it('renders user message content', () => {
    render(<MessageBubble message={userMsg} />);
    expect(screen.getByText('Hello there!')).toBeInTheDocument();
  });

  it('renders bot message content', () => {
    render(<MessageBubble message={botMsg} />);
    expect(screen.getByText('Hi! How can I help?')).toBeInTheDocument();
  });

  it('applies correct test-id for user', () => {
    render(<MessageBubble message={userMsg} />);
    expect(screen.getByTestId('message-user')).toBeInTheDocument();
  });

  it('applies correct test-id for bot', () => {
    render(<MessageBubble message={botMsg} />);
    expect(screen.getByTestId('message-bot')).toBeInTheDocument();
  });
});
