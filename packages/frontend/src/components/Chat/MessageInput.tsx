import { useState, useRef, FormEvent, KeyboardEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { sendMessage } from '../../store/chatSlice';

const MAX_LENGTH = 1000;

export default function MessageInput() {
  const [text, setText] = useState('');
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((s) => s.chat.isLoading);
  const sessionId = useAppSelector((s) => s.chat.sessionId);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = text.trim().length > 0 && text.length <= MAX_LENGTH && !isLoading;

  function autoResize() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  async function handleSubmit(e?: FormEvent) {
    e?.preventDefault();
    if (!canSend) return;

    const content = text.trim();
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    await dispatch(sendMessage({ content, sessionId }));
    textareaRef.current?.focus();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  }

  const charsLeft = MAX_LENGTH - text.length;
  const isNearLimit = charsLeft <= 100;

  return (
    <footer className="border-t border-slate-100 bg-white px-4 pb-4 pt-3">
      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <div className="relative flex-1">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              autoResize();
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a message… (Enter to send)"
            rows={1}
            maxLength={MAX_LENGTH}
            disabled={isLoading}
            data-testid="message-input"
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-14 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-indigo-300 focus:bg-white focus:ring-2 focus:ring-indigo-100 disabled:opacity-50"
          />
          {isNearLimit && (
            <span
              className={`absolute bottom-3 right-3 text-xs ${
                charsLeft <= 0 ? 'text-red-500' : 'text-slate-400'
              }`}
            >
              {charsLeft}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={!canSend}
          data-testid="send-btn"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition-all hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          {isLoading ? (
            <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          )}
        </button>
      </form>

      <p className="mt-2 text-center text-[11px] text-slate-400">
        Press <kbd className="rounded bg-slate-100 px-1 font-mono text-[10px]">Enter</kbd> to send ·{' '}
        <kbd className="rounded bg-slate-100 px-1 font-mono text-[10px]">Shift+Enter</kbd> for new line
      </p>
    </footer>
  );
}
