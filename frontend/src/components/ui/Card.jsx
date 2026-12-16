export default function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-xl border border-[#E4E4DC] bg-white p-6 shadow-[0_1px_2px_rgba(37,44,41,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}
