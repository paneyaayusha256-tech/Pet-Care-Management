export default function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-xl border border-dashed border-[#E4E4DC] bg-white px-6 py-12 text-center">
      <p className="text-sm font-semibold text-[#252C29]">{title}</p>
      {description && (
        <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-[#777F79]">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
