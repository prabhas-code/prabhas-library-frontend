const Loader = ({ fullScreen = true, label = "Loading your library…" }) => {
  return (
    <div
      className={
        fullScreen
          ? "fixed inset-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-sm flex flex-col justify-center items-center gap-4"
          : "w-full py-20 flex flex-col justify-center items-center gap-4"
      }
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-700 to-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-900/20 animate-pulse">
          <svg
            viewBox="0 0 36 36"
            fill="none"
            className="w-8 h-8"
            aria-hidden="true"
          >
            <path
              d="M5 10.5C5 9.119 6.119 8 7.5 8H14.5C16.433 8 18 9.567 18 11.5V28C16.9 26.9 15.4 26.3 13.8 26.3H7.5C6.119 26.3 5 25.181 5 23.8V10.5Z"
              fill="white"
            />
            <path
              d="M31 10.5C31 9.119 29.881 8 28.5 8H21.5C19.567 8 18 9.567 18 11.5V28C19.1 26.9 20.6 26.3 22.2 26.3H28.5C29.881 26.3 31 25.181 31 23.8V10.5Z"
              fill="white"
              fillOpacity="0.78"
            />
            <circle cx="28" cy="9" r="3.5" fill="#FBBF24" />
          </svg>
        </div>
        <div className="absolute -inset-2 rounded-[22px] border-2 border-indigo-200 border-t-indigo-600 animate-spin" />
      </div>
      <p className="text-sm font-medium text-[#525B6A] tracking-tight">{label}</p>
    </div>
  );
};

export default Loader;
