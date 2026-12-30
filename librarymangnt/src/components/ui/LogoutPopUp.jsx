import { useEffect } from "react";
import { LogOut, X } from "lucide-react";

const LogoutPopUp = ({ onConfirm, onCancel }) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-modal-title"
    >
      <div
        className="relative bg-white border border-[#E7E2D9] rounded-3xl p-7 w-full max-w-sm shadow-editorial-lg text-center animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-full text-[#858E9E] hover:text-[#14181F] hover:bg-[#F3F0EA] transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="w-13 h-13 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
          <LogOut size={24} />
        </div>

        <h2
          id="logout-modal-title"
          className="font-display text-2xl font-semibold text-[#14181F] mb-2"
        >
          Sign out?
        </h2>
        <p className="text-sm text-[#525B6A] mb-6 leading-relaxed">
          Your reading list and borrowed books will be waiting when you come
          back.
        </p>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 bg-[#F3F0EA] hover:bg-[#E7E2D9] text-[#14181F] text-sm font-semibold rounded-full transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold rounded-full shadow-sm transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default LogoutPopUp;
