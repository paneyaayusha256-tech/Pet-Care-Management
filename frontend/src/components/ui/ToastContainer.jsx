export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  const toneStyles = {
    success: 'border-[#8FAF98] bg-white text-[#244D3C]',
    error: 'border-[#FECDCA] bg-white text-[#B42318]',
    info: 'border-[#E4E4DC] bg-white text-[#252C29]',
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium shadow-lg ${
            toneStyles[toast.type] || toneStyles.info
          }`}
        >
          <span className="leading-relaxed">{toast.message}</span>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="shrink-0 text-[#777F79] hover:text-[#252C29] cursor-pointer"
            aria-label="Dismiss notification"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}
