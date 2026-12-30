const STYLES = {
  available: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  low: "bg-amber-50 text-amber-700 ring-amber-600/25",
  out: "bg-rose-50 text-rose-700 ring-rose-600/20",
  indigo: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
  neutral: "bg-[#F3F0EA] text-[#525B6A] ring-[#E7E2D9]",
};

const StatusBadge = ({ variant = "neutral", dot = false, children, className = "" }) => {
  const dotColor =
    variant === "available"
      ? "bg-emerald-500"
      : variant === "low"
        ? "bg-amber-500"
        : variant === "out"
          ? "bg-rose-500"
          : variant === "indigo"
            ? "bg-indigo-500"
            : "bg-slate-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ring-1 ring-inset whitespace-nowrap ${STYLES[variant] || STYLES.neutral} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />}
      {children}
    </span>
  );
};

export default StatusBadge;
