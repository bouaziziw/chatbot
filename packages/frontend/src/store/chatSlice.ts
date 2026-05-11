import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Message, SendMessageRequest } from '@mini-chat/shared';
import { chatApi } from '../services/chatApi';

interface ChatState {
  messages: Message[];
  sessionId: string;
  isLoading: boolean;
  error: string | null;
}

const SESSION_KEY = 'mini-chat-session-id';

function getOrCreateSessionId(): string {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

const initialState: ChatState = {
  messages: [],
  sessionId: getOrCreateSessionId(),
  isLoading: false,
  error: null,
};

export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async (sessionId: string) => {
    const response = await chatApi.getMessages(sessionId);
    return response.messages;
  },
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async (payload: SendMessageRequest, { rejectWithValue }) => {
    try {
      return await chatApi.sendMessage(payload);
    } catch (err: unknown) {
      if (err instanceof Error) {
        return rejectWithValue(err.message);
      }
      return rejectWithValue('Failed to send message.');
    }
  },
);

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    clearMessages(state) {
      state.messages = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.fulfilled, (state, action: PayloadAction<Message[]>) => {
        state.messages = action.payload;
      })
      .addCase(sendMessage.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages.push(action.payload.userMessage, action.payload.botMessage);
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isLoading = false;
        state.error = (action.payload as string) ?? 'Something went wrong.';
      });
  },
});

export const { clearError, clearMessages } = chatSlice.actions;
export default chatSlice.reducer;
