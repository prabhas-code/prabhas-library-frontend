import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import {
  ArrowLeft,
  BookOpen,
  ShoppingBag,
  Calendar,
  Tag,
  User,
  ShieldCheck,
  Clock,
  Loader2,
  Mail,
} from "lucide-react";
import api from "../../services/api.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { getStockVariant } from "../../utils/stock.js";
import EmptyState from "../../components/ui/EmptyState.jsx";

const BookDetails = () => {
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);

  const razorKey = import.meta.env.VITE_RAZORPAY_KEY;

  const fetchBook = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get(`/book/${id}`);
      setBook(res.data.book);
    } catch (error) {
      toast.error("Failed to load book details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchBook();
  }, [fetchBook]);

  const handleBorrow = () => {
    if (!user) return navigate("/login");
    navigate("/borrow", { state: { book } });
  };

  const initPay = (order, targetBook) => {
    if (!window.Razorpay) {
      toast.error("Payment gateway is still loading. Please try again.");
      return;
    }

    const options = {
      key: razorKey,
      amount: order.amount,
      currency: order.currency,
      name: "LibraVerse",
      description: `Purchase: ${targetBook.name}`,
      order_id: order.id,
      handler: async (response) => {
        try {
          const verifyRes = await api.post("/verify-payment", {
            ...response,
            book_id: targetBook._id,
            user_id: user._id,
          });

          if (verifyRes.data.success) {
            toast.success(`Payment successful for "${targetBook.name}"!`);
            fetchBook();
          } else {
            toast.error("Payment verification failed");
          }
        } catch (err) {
          toast.error("Error verifying payment");
          console.error(err);
        }
      },
      theme: { color: "#3730A3" },
      modal: {
        ondismiss: () => toast.info("Payment cancelled."),
      },
      prefill: {
        name: user.fullname || "",
        email: user.email || "",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleBuy = async () => {
    if (!user) return navigate("/login");

    try {
      setBuying(true);
      const res = await api.post("/create-order", {
        user_id: user._id,
        book_id: book._id,
      });

      if (res.data.success) {
        initPay(res.data.order, book);
      } else {
        toast.error("Failed to create order");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong while starting payment");
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="h-6 w-32 rounded skeleton mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 h-[440px] rounded-3xl skeleton" />
          <div className="lg:col-span-7 space-y-5">
            <div className="h-6 w-28 rounded-full skeleton" />
            <div className="h-12 w-3/4 rounded-xl skeleton" />
            <div className="h-5 w-1/3 rounded skeleton" />
            <div className="h-28 w-full rounded-xl skeleton" />
            <div className="h-24 w-full rounded-2xl skeleton" />
          </div>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <EmptyState
          icon={BookOpen}
          title="Book not found"
          description="We couldn't find this title in our catalog. It may have been removed by the author."
          actionLabel="Browse Collection"
          onAction={() => navigate("/")}
        />
      </div>
    );
  }

  const stock = getStockVariant(book.availableCopies);
  const outOfStock = !book.availableCopies || book.availableCopies <= 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 animate-fade-up">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B6A] hover:text-[#14181F] mb-7 cursor-pointer transition-colors"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="bg-white border border-[#E7E2D9] rounded-[28px] overflow-hidden shadow-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Studio Showcase */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#F4F1EA] via-[#EDE8DD] to-[#E5DFD2] p-10 md:p-12 flex items-center justify-center relative">
            <img
              src={book.thumbnailphoto || "https://via.placeholder.com/300x420"}
              alt={book.name}
              className="w-60 sm:w-64 aspect-[2/3] object-cover rounded-xl book-cover-shadow bg-white"
            />
          </div>

          {/* Right Info Column */}
          <div className="lg:col-span-7 p-7 sm:p-10 md:p-12 flex flex-col">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              {book.genre && (
                <StatusBadge variant="indigo">
                  <Tag size={12} />
                  {book.genre}
                </StatusBadge>
              )}
              <StatusBadge variant={stock.variant} dot>
                {stock.label}
              </StatusBadge>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F] leading-tight mb-3">
              {book.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[#525B6A] mb-6">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <User size={15} className="text-indigo-600" />
                {book.author?.fullname || "Unknown Author"}
              </span>
              {book.author?.email && (
                <span className="inline-flex items-center gap-1.5 text-[#858E9E]">
                  <Mail size={14} />
                  {book.author.email}
                </span>
              )}
            </div>

            <p className="text-[15px] text-[#3F4652] leading-relaxed mb-8">
              {book.description || "No synopsis provided for this title."}
            </p>

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-2xl p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858E9E] mb-1">
                  Loan Period
                </p>
                <p className="text-sm font-semibold text-[#14181F] flex items-center gap-1.5">
                  <Clock size={14} className="text-amber-600" />
                  15 Days
                </p>
              </div>
              <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-2xl p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858E9E] mb-1">
                  Added On
                </p>
                <p className="text-sm font-semibold text-[#14181F] flex items-center gap-1.5 tabular-nums">
                  <Calendar size={14} className="text-indigo-600" />
                  {new Date(book.createdAt).toLocaleDateString("en-GB", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="bg-[#FAF9F6] border border-[#EFEAE2] rounded-2xl p-3.5 col-span-2 sm:col-span-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858E9E] mb-1">
                  Last Updated
                </p>
                <p className="text-sm font-semibold text-[#14181F] tabular-nums">
                  {new Date(book.updatedAt).toLocaleDateString("en-GB", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>

            {/* Price & CTA Bar */}
            <div className="mt-auto bg-[#FAF9F6] border border-[#E7E2D9] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#858E9E]">Purchase Price</p>
                <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
                  ₹{Number(book.price || 0).toLocaleString("en-IN")}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:w-auto w-full">
                <button
                  type="button"
                  onClick={handleBorrow}
                  disabled={outOfStock}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-amber-400 hover:bg-amber-500 text-[#14181F] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <BookOpen size={16} />
                  Borrow for Free
                </button>
                <button
                  type="button"
                  onClick={handleBuy}
                  disabled={buying || outOfStock}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-[#14181F] hover:bg-indigo-700 text-white disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {buying ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <ShoppingBag size={16} />
                  )}
                  Buy Now
                </button>
              </div>
            </div>

            <p className="mt-3 text-xs text-[#858E9E] inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-600" />
              Secure checkout powered by Razorpay · Instant library access
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
