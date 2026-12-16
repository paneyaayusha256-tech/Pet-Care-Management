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
              className="block text-xs font-medium text-[#252C29]"
            >
              {label}
            </label>
          )}
          {rightLabel}
        </div>
      )}
      <div className="relative flex items-center">
        {icon && (
          <span className="pointer-events-none absolute left-3 text-[#777F79]">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={type}
          className={`w-full rounded-lg border bg-white py-2 text-sm text-[#252C29] placeholder:text-[#777F79]/70 focus:outline-none focus:ring-2 transition-colors ${
            icon ? 'pl-9' : 'pl-3'
          } ${rightElement ? 'pr-9' : 'pr-3'} ${
            error
              ? 'border-[#D92D20] focus:border-[#D92D20] focus:ring-[#D92D20]/15'
              : 'border-[#E4E4DC] focus:border-[#244D3C] focus:ring-[#244D3C]/15'
          } ${className}`}
          {...props}
        />
        {rightElement && (
          <span className="absolute right-2.5 flex items-center">{rightElement}</span>
        )}
      </div>
      {error && <p className="text-xs text-[#B42318]">{error}</p>}
    </div>
  );
}
