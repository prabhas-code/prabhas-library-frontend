import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  BookOpen,
  BarChart3,
  IndianRupee,
  Plus,
  ArrowRight,
  Clock,
} from "lucide-react";
import api from "../../services/api.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { getStockVariant } from "../../utils/stock.js";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { DashboardSkeleton } from "../../components/ui/Skeleton.jsx";

const AuthorDashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    borrowedBooks: 0,
    earnings: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await api.get("/books");
        if (res.data) {
          setBooks(res.data.books || []);
          setStats({
            totalBooks: res.data.totalBooks || 0,
            availableBooks: res.data.availableBooks || 0,
            borrowedBooks: res.data.borrowedBooks || 0,
            earnings: res.data.earnings || 0,
          });
        }
      } catch (error) {
        console.error("Error loading dashboard:", error);
        toast.error("Failed to load author dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="max-w-7xl mx-auto animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
            Overview
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            Author Dashboard
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Monitor your catalog performance, active borrows, and earnings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/createbook")}
          className="self-start sm:self-auto inline-flex items-center gap-2 bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md transition-all cursor-pointer"
        >
          <Plus size={16} />
          Add New Book
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
        <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
              Total Titles
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <BarChart3 size={18} />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
            {stats.totalBooks}
          </p>
        </div>

        <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
              In Stock
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <BookOpen size={18} />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
            {stats.availableBooks}
          </p>
        </div>

        <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
              Borrowed Out
            </span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Clock size={18} />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
            {stats.borrowedBooks}
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#14181F] to-[#312E81] text-white rounded-2xl p-5 shadow-editorial">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
              Total Earnings
            </span>
            <div className="w-9 h-9 rounded-xl bg-white/15 text-amber-300 flex items-center justify-center">
              <IndianRupee size={18} />
            </div>
          </div>
          <p className="font-display text-3xl font-bold tabular-nums">
            ₹{Number(stats.earnings || 0).toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Recent Catalog */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display text-2xl font-semibold text-[#14181F]">
          Recent Publications
        </h2>
        {books.length > 0 && (
          <button
            type="button"
            onClick={() => navigate("/mybooks")}
            className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:underline cursor-pointer"
          >
            Manage all <ArrowRight size={15} />
          </button>
        )}
      </div>

      {books.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Publish your first book"
          description="Upload a cover, generate a synopsis with AI, and share your work with LibraVerse readers."
          actionLabel="Add New Book"
          onAction={() => navigate("/createbook")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.slice(0, 6).map((book) => {
            const stock = getStockVariant(book.availableCopies);
            return (
              <div
                key={book._id}
                onClick={() => navigate(`/updatebook/${book._id}`)}
                className="group bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden shadow-2xs hover:shadow-editorial transition-all cursor-pointer"
              >
                <div className="h-48 bg-gradient-to-b from-[#F4F1EA] to-[#EAE5DA] flex items-center justify-center p-5 relative">
                  <div className="absolute top-3 right-3">
                    <StatusBadge variant={stock.variant} dot>
                      {stock.label}
                    </StatusBadge>
                  </div>
                  <img
                    src={book.thumbnailphoto}
                    alt={book.name}
                    className="h-36 w-26 object-cover rounded-md book-cover-shadow bg-white group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-[#14181F] truncate">
                    {book.name}
                  </h3>
                  <div className="flex items-center justify-between mt-1.5 text-xs text-[#6B7280]">
                    <span>{book.genre}</span>
                    <span className="font-bold text-[#14181F] tabular-nums">
                      ₹{Number(book.price || 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AuthorDashboard;
