import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { clearError } from '../../store/chatSlice';

export default function ErrorBanner() {
  const error = useAppSelector((s) => s.chat.error);
  const dispatch = useAppDispatch();

  if (!error) return null;

  return (
    <div
      role="alert"
      data-testid="error-banner"
      className="flex items-center justify-between border-b border-red-100 bg-red-50 px-4 py-2.5 text-sm text-red-700"
    >
      <span className="flex items-center gap-2">
        <svg className="h-4 w-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </span>
      <button
        onClick={() => dispatch(clearError())}
        className="ml-4 text-red-500 hover:text-red-700"
        aria-label="Dismiss error"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
