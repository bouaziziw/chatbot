import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { fetchMessages } from '../../store/chatSlice';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import ErrorBanner from './ErrorBanner';

export default function ChatPage() {
  const dispatch = useAppDispatch();
  const sessionId = useAppSelector((s) => s.chat.sessionId);

  useEffect(() => {
    dispatch(fetchMessages(sessionId));
  }, [dispatch, sessionId]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4">
      <div className="flex h-[calc(100vh-2rem)] max-h-[800px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
        <ChatHeader />
        <ErrorBanner />
        <MessageList />
        <MessageInput />
      </div>
    </div>
  );
}
