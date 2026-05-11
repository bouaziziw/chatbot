import axios from 'axios';
import type {
  SendMessageRequest,
  SendMessageResponse,
  GetMessagesResponse,
} from '@mini-chat/shared';

const BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error.response?.data?.message ?? error.message ?? 'Network error';
    return Promise.reject(new Error(message));
  },
);

export const chatApi = {

  async sendMessage(payload: SendMessageRequest): Promise<SendMessageResponse> {
    const { data } = await api.post<SendMessageResponse>('/messages', payload);
    return data;
  },

  async getMessages(sessionId: string): Promise<GetMessagesResponse> {
    const { data } = await api.get<GetMessagesResponse>(`/messages/${sessionId}`);
    return data;
  },
};
