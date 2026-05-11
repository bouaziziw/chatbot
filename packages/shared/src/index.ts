export type MessageRole = 'user' | 'bot';

export interface Message {
  id: string;
  content: string;
  role: MessageRole;
  createdAt: string;
  sessionId: string;
}

export interface SendMessageRequest {
  content: string;
  sessionId: string;
}

export interface SendMessageResponse {
  userMessage: Message;
  botMessage: Message;
}

export interface KeywordRule {
  id: string;
  keywords: string[];
  response: string;
  createdAt: string;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface GetMessagesResponse {
  messages: Message[];
}
