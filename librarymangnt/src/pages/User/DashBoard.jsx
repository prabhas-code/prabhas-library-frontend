import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  BookCheck,
  Clock,
  Sparkles,
  ArrowRight,
  CalendarClock,
  ShoppingBag,
  Layers,
} from "lucide-react";
import api from "../../services/api.js";
import { DashboardSkeleton } from "../../components/ui/Skeleton.jsx";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";

const getDaysRemaining = (dueDate) => {
  if (!dueDate) return null;
  const diff = new Date(dueDate).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

const formatDate = (d) => {
  if (!d) return "—";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return "—";
  return dt.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const Dashboard = ({
  borrowedBooks: borrowedProp,
  returnedBooks: returnedProp,
}) => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [borrowedBooks, setBorrowedBooks] = useState(
    Array.isArray(borrowedProp) ? borrowedProp : [],
  );
  const [returnedBooks, setReturnedBooks] = useState(
    Array.isArray(returnedProp) ? returnedProp : [],
  );
  const [loading, setLoading] = useState(
    !Array.isArray(borrowedProp) && !Array.isArray(returnedProp),
  );

  useEffect(() => {
    if (Array.isArray(borrowedProp)) setBorrowedBooks(borrowedProp);
    if (Array.isArray(returnedProp)) setReturnedBooks(returnedProp);
  }, [borrowedProp, returnedProp]);

  useEffect(() => {
    const shouldFetch =
      !Array.isArray(borrowedProp) && !Array.isArray(returnedProp);
    if (!shouldFetch) return;

    let mounted = true;
    const fetchData = async () => {
      setLoading(true);
      try {
        const [bRes, rRes] = await Promise.all([
          api.get("/user/borrowed/books"),
          api.get("/user/returned/books"),
        ]);
        if (!mounted) return;
        setBorrowedBooks(bRes.data?.borrowedBooks ?? bRes.data ?? []);
        setReturnedBooks(rRes.data?.returnedBooks ?? rRes.data ?? []);
      } catch (err) {
        console.error("fetch dashboard data", err);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchData();
    return () => {
      mounted = false;
    };
  }, [borrowedProp, returnedProp]);

  const currentlyBorrowed = borrowedBooks?.length || 0;
  const totalReturned = returnedBooks?.length || 0;
  const totalBorrowed = currentlyBorrowed + totalReturned;
  const dueSoonCount = borrowedBooks.filter((b) => {
    const days = getDaysRemaining(b.returnAt);
    return days !== null && days <= 3;
  }).length;

  const firstName =
    user?.fullname?.split(" ")[0] || user?.username || "Reader";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-10 animate-fade-up">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#14181F] via-[#1D2238] to-[#312E81] text-white p-7 sm:p-9 mb-8 shadow-editorial-lg">
        <div className="absolute -right-12 -top-12 w-60 h-60 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
        <div className="absolute right-10 bottom-0 w-44 h-44 rounded-full bg-amber-400/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 overflow-hidden flex items-center justify-center text-xl font-bold shrink-0">
              {user?.profilephoto ? (
                <img
                  src={user.profilephoto}
                  alt={user.fullname || "Reader"}
                  className="w-full h-full object-cover"
                />
              ) : (
                firstName.charAt(0).toUpperCase()
              )}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300 mb-1">
                Reader Hub
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
                Welcome back, {firstName}
              </h1>
              <p className="text-sm text-slate-300 mt-0.5">
                {dueSoonCount > 0
                  ? `${dueSoonCount} ${dueSoonCount === 1 ? "book is" : "books are"} due within 3 days.`
                  : "All caught up — ready to explore something new?"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 bg-white hover:bg-amber-300 text-[#14181F] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              Browse Books
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => navigate("/chatbot")}
              className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <Sparkles size={15} className="text-amber-300" />
              AI Librarian
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8">
            <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
                  All-Time Loans
                </span>
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                  <Layers size={18} />
                </div>
              </div>
              <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
                {totalBorrowed}
              </p>
            </div>

            <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
                  Reading Now
                </span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <BookOpen size={18} />
                </div>
              </div>
              <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
                {currentlyBorrowed}
              </p>
            </div>

            <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
                  Returned
                </span>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <BookCheck size={18} />
                </div>
              </div>
              <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
                {totalReturned}
              </p>
            </div>

            <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
                  Due Soon
                </span>
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    dueSoonCount > 0
                      ? "bg-rose-50 text-rose-600"
                      : "bg-[#F3F0EA] text-[#525B6A]"
                  }`}
                >
                  <Clock size={18} />
                </div>
              </div>
              <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
                {dueSoonCount}
              </p>
            </div>
          </div>

          {/* Currently Borrowed Shelf */}
          <section className="bg-white border border-[#E7E2D9] rounded-3xl p-6 sm:p-7 shadow-2xs mb-8">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#14181F]">
                  Currently Borrowed
                </h2>
                <p className="text-xs text-[#858E9E] mt-0.5">
                  Active 15-day loans in your reading bag
                </p>
              </div>
              {borrowedBooks.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigate("/borrowed")}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-800 cursor-pointer"
                >
                  View all
                  <ArrowRight size={15} />
                </button>
              )}
            </div>

            {borrowedBooks.length === 0 ? (
              <EmptyState
                icon={BookOpen}
                title="Your shelf is currently empty"
                description="Borrow any book from the catalog to enjoy a free 15-day reading period."
                actionLabel="Explore Catalog"
                onAction={() => navigate("/")}
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {borrowedBooks.slice(0, 4).map((item) => {
                  const days = getDaysRemaining(item.returnAt);
                  const badgeVariant =
                    days !== null && days < 0
                      ? "out"
                      : days !== null && days <= 3
                        ? "low"
                        : "available";
                  const badgeText =
                    days === null
                      ? "Active"
                      : days < 0
                        ? `Overdue ${Math.abs(days)}d`
                        : days === 0
                          ? "Due today"
                          : `${days}d left`;

                  return (
                    <div
                      key={item._id}
                      onClick={() => navigate("/return", { state: { item } })}
                      className="group bg-[#FAF9F6] border border-[#EFEAE2] hover:border-indigo-300 rounded-2xl p-4 flex flex-col cursor-pointer transition-all hover:shadow-editorial"
                    >
                      <div className="h-44 rounded-xl bg-gradient-to-b from-[#EDE8DD] to-[#E5DFD2] flex items-center justify-center p-4 mb-3.5 relative">
                        <div className="absolute top-2.5 right-2.5">
                          <StatusBadge variant={badgeVariant} dot>
                            {badgeText}
                          </StatusBadge>
                        </div>
                        <img
                          src={item.book_id?.thumbnailphoto}
                          alt={item.book_id?.name}
                          className="h-32 w-24 object-cover rounded book-cover-shadow bg-white group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <h3 className="font-display text-base font-semibold text-[#14181F] line-clamp-1">
                        {item.book_id?.name}
                      </h3>
                      <p className="text-xs text-[#6B7280] mt-0.5 truncate">
                        by {item.book_id?.author?.fullname ?? "Unknown"}
                      </p>
                      <p className="text-xs text-[#858E9E] mt-2 pt-2 border-t border-[#EAE5DA] flex items-center justify-between">
                        <span>Due {formatDate(item.returnAt)}</span>
                        <span className="font-semibold text-indigo-700 group-hover:translate-x-0.5 transition-transform">
                          Return →
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Bottom Split: Recently Returned + Reminders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="bg-white border border-[#E7E2D9] rounded-3xl p-6 shadow-2xs">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-xl font-semibold text-[#14181F]">
                  Recently Returned
                </h2>
                <button
                  type="button"
                  onClick={() => navigate("/returned")}
                  className="text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
                >
                  Full history
                </button>
              </div>

              {returnedBooks.length === 0 ? (
                <p className="text-sm text-[#858E9E] py-6 text-center">
                  No returned books yet — your reading history will appear here.
                </p>
              ) : (
                <div className="divide-y divide-[#F0ECE4]">
                  {returnedBooks.slice(0, 4).map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <img
                        src={item.book_id?.thumbnailphoto}
                        alt={item.book_id?.name}
                        className="h-16 w-12 object-cover rounded-md shadow-sm bg-[#F3F0EA] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-[#14181F] truncate">
                          {item.book_id?.name}
                        </h4>
                        <p className="text-xs text-[#6B7280] truncate">
                          {item.book_id?.author?.fullname || "Unknown Author"}
                        </p>
                        <p className="text-[11px] text-[#858E9E] mt-0.5 tabular-nums">
                          Returned{" "}
                          {formatDate(
                            item.returnedAt ?? item.updatedAt ?? item.returnAt,
                          )}
                        </p>
                      </div>
                      <StatusBadge variant="available">Returned</StatusBadge>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white border border-[#E7E2D9] rounded-3xl p-6 shadow-2xs flex flex-col">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-xl font-semibold text-[#14181F]">
                  Due Date Reminders
                </h2>
                <CalendarClock size={18} className="text-amber-600" />
              </div>

              {borrowedBooks.length === 0 ? (
                <p className="text-sm text-[#858E9E] py-6 text-center">
                  No upcoming return reminders right now.
                </p>
              ) : (
                <div className="space-y-3 flex-1">
                  {borrowedBooks.slice(0, 5).map((item) => {
                    const days = getDaysRemaining(item.returnAt);
                    const urgent = days !== null && days <= 3;
                    return (
                      <div
                        key={item._id}
                        className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border ${
                          urgent
                            ? "bg-rose-50/70 border-rose-200/80"
                            : "bg-[#FAF9F6] border-[#EFEAE2]"
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#14181F] truncate">
                            {item.book_id?.name}
                          </p>
                          <p className="text-xs text-[#6B7280] tabular-nums">
                            Due on {formatDate(item.returnAt)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate("/return", { state: { item } })}
                          className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white border border-[#E7E2D9] hover:border-indigo-300 text-[#14181F] shrink-0 cursor-pointer transition-colors"
                        >
                          Return
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              <button
                type="button"
                onClick={() => navigate("/mypurchases")}
                className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#F3F0EA] hover:bg-[#E7E2D9] text-sm font-semibold text-[#14181F] transition-colors cursor-pointer"
              >
                <ShoppingBag size={15} />
                View My Purchases
              </button>
            </section>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
