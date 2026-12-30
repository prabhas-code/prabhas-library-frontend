import { useNavigate } from "react-router-dom";
import { BookOpen, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-md text-center">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-6">
          <BookOpen size={30} />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600 mb-2">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#14181F] mb-3">
          This chapter isn’t on our shelves
        </h1>
        <p className="text-sm text-[#525B6A] leading-relaxed mb-8">
          The page you’re looking for may have been moved, removed, or never
          existed in the LibraVerse catalog.
        </p>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="inline-flex items-center gap-2 bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} />
          Back to Explore
        </button>
      </div>
    </div>
  );
};

export default NotFound;

