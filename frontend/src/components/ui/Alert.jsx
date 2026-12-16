export default function Alert({ variant = 'info', children, className = '' }) {
  const styles = {
    info: 'border-[#8FAF98]/50 bg-[#EDE6D9]/40 text-[#244D3C]',
    success: 'border-[#8FAF98] bg-[#244D3C]/5 text-[#244D3C]',
    error: 'border-[#FECDCA] bg-[#FEF3F2] text-[#B42318]',
    warning: 'border-[#FDE68A] bg-[#FFFBEB] text-[#92400E]',
  };

  return (
    <div
      className={`rounded-lg border px-4 py-3 text-xs font-medium leading-relaxed ${styles[variant] || styles.info} ${className}`}
    >
      {children}
    </div>
  );
}
