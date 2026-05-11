export default function TypingIndicator() {
  return (
    <div className="flex animate-fade-in items-end gap-2" data-testid="typing-indicator">
      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600">
        <svg className="h-3.5 w-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
        </svg>
      </div>
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-slate-100 px-4 py-3 shadow-sm">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="inline-block h-2 w-2 animate-bounce-dot rounded-full bg-slate-400"
            style={{ animationDelay: `${i * 0.16}s` }}
          />
        ))}
      </div>
    </div>
  );
}
