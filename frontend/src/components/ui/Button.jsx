export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#F8F8F4] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-[#244D3C] text-white hover:bg-[#1B3B2E] focus:ring-[#244D3C]',
    secondary:
      'bg-[#EDE6D9] text-[#252C29] hover:bg-[#E2D8C7] focus:ring-[#8FAF98]',
    outline:
      'border border-[#E4E4DC] bg-white text-[#252C29] hover:bg-[#F8F8F4] focus:ring-[#244D3C]',
    ghost:
      'text-[#777F79] hover:text-[#252C29] hover:bg-[#EDE6D9]/50 focus:ring-[#8FAF98]',
    danger:
      'bg-[#B42318] text-white hover:bg-[#912018] focus:ring-[#B42318]',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-sm',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
