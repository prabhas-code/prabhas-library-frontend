const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}) => (
  <div className="bg-white border border-dashed border-[#D9D2C5] rounded-3xl px-6 py-14 text-center max-w-xl mx-auto">
    {Icon && (
      <div className="w-14 h-14 rounded-2xl bg-[#F3F0EA] text-indigo-600 flex items-center justify-center mx-auto mb-5">
        <Icon size={26} />
      </div>
    )}
    <h3 className="font-display text-2xl font-semibold text-[#14181F] mb-2">
      {title}
    </h3>
    {description && (
      <p className="text-sm text-[#525B6A] leading-relaxed mb-6 max-w-md mx-auto">
        {description}
      </p>
    )}
    {(actionLabel || secondaryActionLabel) && (
      <div className="flex flex-wrap items-center justify-center gap-3">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
        {secondaryActionLabel && onSecondaryAction && (
          <button
            type="button"
            onClick={onSecondaryAction}
            className="bg-[#F3F0EA] hover:bg-[#E7E2D9] text-[#14181F] text-sm font-semibold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            {secondaryActionLabel}
          </button>
        )}
      </div>
    )}
  </div>
);

export default EmptyState;

