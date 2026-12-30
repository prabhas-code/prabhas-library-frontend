import { useNavigate } from "react-router-dom";
import { Calendar, ArrowRight, RotateCcw } from "lucide-react";
import StatusBadge from "../ui/StatusBadge";

const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

const ListOfBorrowedBooks = ({ item }) => {
  const navigate = useNavigate();
  const book = item?.book_id || {};

  const issuedMs = new Date(item.issuedAt).getTime();
  const returnMs = new Date(item.returnAt).getTime();
  const nowMs = Date.now();
  const totalMs = Math.max(1, returnMs - issuedMs);
  const elapsedPct = Math.min(100, Math.max(0, ((nowMs - issuedMs) / totalMs) * 100));
  const daysLeft = Math.ceil((returnMs - nowMs) / (1000 * 60 * 60 * 24));

  const badgeVariant =
    daysLeft < 0 ? "out" : daysLeft <= 3 ? "low" : "available";
  const badgeLabel =
    daysLeft < 0
      ? `Overdue by ${Math.abs(daysLeft)}d`
      : daysLeft === 0
        ? "Due today"
        : `${daysLeft} days left`;

  return (
    <li className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs hover:shadow-editorial transition-all flex flex-col sm:flex-row gap-5">
      {/* Cover */}
      <div className="sm:w-32 h-44 sm:h-auto bg-gradient-to-b from-[#F4F1EA] to-[#EAE5DA] rounded-xl flex items-center justify-center p-3 shrink-0">
        <img
          className="h-36 sm:h-38 w-26 object-cover rounded-md book-cover-shadow bg-white"
          src={book.thumbnailphoto}
          alt={book.name || "Book cover"}
          loading="lazy"
        />
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          {book.genre && (
            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full">
              {book.genre}
            </span>
          )}
          {!item.returned ? (
            <StatusBadge variant={badgeVariant} dot>
              {badgeLabel}
            </StatusBadge>
          ) : (
            <StatusBadge variant="available">Returned</StatusBadge>
          )}
        </div>

        <h2 className="font-display text-xl font-semibold text-[#14181F] leading-snug line-clamp-1">
          {book.name}
        </h2>
        <p className="text-sm text-[#6B7280] mt-0.5">
          by {book.author?.fullname || "Unknown Author"}
        </p>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-3 mt-4 text-xs">
          <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-xl px-3 py-2">
            <span className="text-[#858E9E] block mb-0.5">Issued</span>
            <span className="font-semibold text-[#14181F] inline-flex items-center gap-1 tabular-nums">
              <Calendar size={12} className="text-indigo-600" />
              {formatDate(item.issuedAt)}
            </span>
          </div>
          <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-xl px-3 py-2">
            <span className="text-[#858E9E] block mb-0.5">Due Date</span>
            <span
              className={`font-semibold inline-flex items-center gap-1 tabular-nums ${
                daysLeft < 0 ? "text-rose-600" : "text-[#14181F]"
              }`}
            >
              <Calendar size={12} />
              {formatDate(item.returnAt)}
            </span>
          </div>
        </div>

        {/* Loan Progress Bar */}
        {!item.returned && (
          <div className="mt-3.5">
            <div className="h-1.5 w-full rounded-full bg-[#EFEAE2] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  daysLeft < 0
                    ? "bg-rose-500"
                    : daysLeft <= 3
                      ? "bg-amber-500"
                      : "bg-indigo-600"
                }`}
                style={{ width: `${elapsedPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-[#14181F] tabular-nums">
            Value: ₹{Number(book.price || 0).toLocaleString("en-IN")}
          </p>
          <button
            type="button"
            onClick={() => navigate("/return", { state: { item } })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#14181F] hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw size={13} />
            Return Book
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </li>
  );
};

export default ListOfBorrowedBooks;
