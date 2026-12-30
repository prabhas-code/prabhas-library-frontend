import { memo } from "react";

const BrandLogo = ({ variant = "dark", size = "md", showTagline = false }) => {
  const isLight = variant === "light";
  const iconSize = size === "sm" ? "w-8 h-8" : size === "lg" ? "w-11 h-11" : "w-9 h-9";
  const textSize =
    size === "sm" ? "text-lg" : size === "lg" ? "text-2xl" : "text-xl";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconSize} rounded-xl bg-gradient-to-br from-indigo-700 to-indigo-500 flex items-center justify-center shadow-md shadow-indigo-900/20 shrink-0`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="w-2/3 h-2/3"
          aria-hidden="true"
        >
          <path
            d="M5 10.5C5 9.119 6.119 8 7.5 8H14.5C16.433 8 18 9.567 18 11.5V28C16.9 26.9 15.4 26.3 13.8 26.3H7.5C6.119 26.3 5 25.181 5 23.8V10.5Z"
            fill="white"
            fillOpacity="0.96"
          />
          <path
            d="M31 10.5C31 9.119 29.881 8 28.5 8H21.5C19.567 8 18 9.567 18 11.5V28C19.1 26.9 20.6 26.3 22.2 26.3H28.5C29.881 26.3 31 25.181 31 23.8V10.5Z"
            fill="white"
            fillOpacity="0.78"
          />
          <circle cx="28" cy="9" r="3.5" fill="#FBBF24" />
        </svg>
      </div>
      <div className="leading-none">
        <span
          className={`font-display font-bold tracking-tight ${textSize} ${
            isLight ? "text-white" : "text-[#14181F]"
          }`}
        >
          Libra<span className={isLight ? "text-amber-300" : "text-indigo-600"}>Verse</span>
        </span>
        {showTagline && (
          <p
            className={`text-[10px] font-medium tracking-wider uppercase mt-0.5 ${
              isLight ? "text-indigo-200/80" : "text-[#858E9E]"
            }`}
          >
            Digital Library
          </p>
        )}
      </div>
    </div>
  );
};

export default memo(BrandLogo);

