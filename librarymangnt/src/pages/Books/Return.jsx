import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Loader2,
  RotateCcw,
  User,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import api from "../../services/api.js";
import EmptyState from "../../components/ui/EmptyState.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";

const formatDate = (value) => {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Return = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const { state } = useLocation();
  const [submitting, setSubmitting] = useState(false);

  const { item } = state || {};

  if (!item || !item.book_id) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <EmptyState
          icon={BookOpen}
          title="No loan selected"
          description="Select a book from your Borrowed list to initiate a return."
          actionLabel="Go to Borrowed Books"
          onAction={() => navigate("/borrowed")}
        />
      </div>
    );
  }

  const book = item.book_id;
  const dueMs = new Date(item.returnAt).getTime();
  const lateDays =
    Date.now() > dueMs
      ? Math.ceil((Date.now() - dueMs) / (1000 * 60 * 60 * 24))
      : 0;

  const handleReturn = async () => {
    try {
      setSubmitting(true);
      const response = await api.post("/return", {
        transaction_id: item._id,
      });
      toast.success(response.data.message || "Book returned successfully!");
      navigate("/returned");
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || "Return request failed";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-12 animate-fade-up">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B6A] hover:text-[#14181F] mb-7 cursor-pointer"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="bg-white border border-[#E7E2D9] rounded-[28px] overflow-hidden shadow-editorial grid grid-cols-1 md:grid-cols-12">
        {/* Book Summary */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#F4F1EA] to-[#E6E0D4] p-8 flex flex-col items-center justify-center text-center">
          <img
            src={book.thumbnailphoto}
            alt={book.name}
            className="w-44 aspect-[2/3] object-cover rounded-xl book-cover-shadow bg-white mb-6"
          />
          {book.genre && (
            <StatusBadge variant="indigo" className="mb-3">
              {book.genre}
            </StatusBadge>
          )}
          <h2 className="font-display text-2xl font-semibold text-[#14181F]">
            {book.name}
          </h2>
          <p className="text-sm text-[#525B6A] mt-1">
            by {book.author?.fullname || "Unknown Author"}
          </p>
        </div>

        {/* Return Confirmation */}
        <div className="md:col-span-7 p-7 sm:p-10 flex flex-col">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
            Return Confirmation
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#14181F] mb-2">
            Ready to return this book?
          </h1>
          <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
            {book.description || "Confirming will check this book back into the LibraVerse catalog."}
          </p>

          <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-2xl divide-y divide-[#EFEAE2] text-sm mb-6">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280] inline-flex items-center gap-2">
                <User size={15} /> Returner
              </span>
              <span className="font-semibold text-[#14181F]">{user?.fullname}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280] inline-flex items-center gap-2">
                <Calendar size={15} /> Issued On
              </span>
              <span className="font-semibold text-[#14181F] tabular-nums">
                {formatDate(item.issuedAt || item.createdAt)}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280] inline-flex items-center gap-2">
                <Calendar size={15} /> Due Date
              </span>
              <span
                className={`font-semibold tabular-nums ${
                  lateDays > 0 ? "text-rose-600" : "text-[#14181F]"
                }`}
              >
                {formatDate(item.returnAt)}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280]">Status</span>
              {lateDays > 0 ? (
                <StatusBadge variant="out" dot>
                  Overdue by {lateDays} day{lateDays > 1 ? "s" : ""}
                </StatusBadge>
              ) : (
                <StatusBadge variant="available" dot>
                  On time
                </StatusBadge>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleReturn}
            disabled={submitting}
            className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-[#14181F] hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-full shadow-md transition-all disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing return…
              </>
            ) : (
              <>
                <RotateCcw size={18} />
                Confirm Return
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Return;
