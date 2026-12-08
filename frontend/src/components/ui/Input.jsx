export default function Input({
  id,
  label,
  rightLabel,
  icon,
  rightElement,
  type = 'text',
  error,
  className = '',
  ...props
}) {
  return (
    <div className="space-y-1.5">
      {(label || rightLabel) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={id}
              className="block text-xs font-semibold text-slate-700"
            >
              {label}
            </label>
          )}
          {rightLabel}
        </div>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="pointer-events-none absolute left-3.5 text-slate-400">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          className={`w-full rounded-xl border py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
            icon ? 'pl-10' : 'pl-3.5'
          } ${rightElement ? 'pr-10' : 'pr-3.5'} ${
            error
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
              : 'border-slate-200 bg-slate-50/70 focus:border-[#0e5a49] focus:bg-white focus:ring-[#0e5a49]/20'
          } ${className}`}
          {...props}
        />
        {rightElement && (
          <span className="absolute right-3 flex items-center">{rightElement}</span>
        )}
      </div>
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
