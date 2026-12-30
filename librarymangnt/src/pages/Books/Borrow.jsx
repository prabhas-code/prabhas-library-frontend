import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Loader2,
  User,
} from "lucide-react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import api from "../../services/api.js";
import EmptyState from "../../components/ui/EmptyState.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { getStockVariant } from "../../utils/stock.js";

const Borrow = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [submitting, setSubmitting] = useState(false);

  const { book } = state || {};

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <EmptyState
          icon={BookOpen}
          title="No book selected"
          description="Please choose a book from the catalog before confirming a borrow request."
          actionLabel="Browse Collection"
          onAction={() => navigate("/")}
        />
      </div>
    );
  }

  const stock = getStockVariant(book.availableCopies);
  const issueDate = new Date();
  const dueDate = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000);

  const handleBorrow = async () => {
    try {
      setSubmitting(true);
      const response = await api.post("/borrow", {
        user_id: user._id,
        book_id: book._id,
      });
      toast.success(response.data.message || "Book borrowed successfully!");
      navigate("/borrowed");
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || "Borrow request failed";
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
          <div className="flex items-center gap-2 mb-3">
            {book.genre && <StatusBadge variant="indigo">{book.genre}</StatusBadge>}
            <StatusBadge variant={stock.variant} dot>
              {stock.label}
            </StatusBadge>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#14181F]">
            {book.name}
          </h2>
          <p className="text-sm text-[#525B6A] mt-1">
            by {book.author?.fullname || "Unknown Author"}
          </p>
        </div>

        {/* Loan Terms */}
        <div className="md:col-span-7 p-7 sm:p-10 flex flex-col">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 mb-1.5">
            Loan Confirmation
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#14181F] mb-2">
            Confirm your borrow
          </h1>
          <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
            {book.description || "Enjoy a free 15-day lending period with LibraVerse."}
          </p>

          <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-2xl divide-y divide-[#EFEAE2] text-sm mb-6">
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280] inline-flex items-center gap-2">
                <User size={15} /> Borrower
              </span>
              <span className="font-semibold text-[#14181F]">{user?.fullname}</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280] inline-flex items-center gap-2">
                <Calendar size={15} /> Issue Date
              </span>
              <span className="font-semibold text-[#14181F] tabular-nums">
                {issueDate.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280] inline-flex items-center gap-2">
                <Calendar size={15} className="text-amber-600" /> Return By
              </span>
              <span className="font-semibold text-amber-700 tabular-nums">
                {dueDate.toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}{" "}
                (15 days)
              </span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-[#6B7280]">Borrow Fee</span>
              <span className="font-bold text-emerald-700">Free</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleBorrow}
            disabled={submitting}
            className="mt-auto w-full inline-flex items-center justify-center gap-2 bg-[#14181F] hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-full shadow-md transition-all disabled:opacity-60 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Confirming loan…
              </>
            ) : (
              <>
                <CheckCircle2 size={18} />
                Confirm Borrow
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Borrow;
