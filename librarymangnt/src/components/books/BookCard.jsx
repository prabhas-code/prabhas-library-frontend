import { memo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { ShoppingBag, BookOpen, ArrowUpRight, Loader2 } from "lucide-react";
import api from "../../services/api";
import StatusBadge from "../ui/StatusBadge";
import { getStockVariant } from "../../utils/stock";

const FALLBACK_COVER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='420' viewBox='0 0 300 420'%3E%3Crect width='300' height='420' fill='%23E7E2D9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23858E9E' font-family='sans-serif' font-size='16'%3ENo Cover%3C/text%3E%3C/svg%3E";

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const [buying, setBuying] = useState(false);

  const razorKey = import.meta.env.VITE_RAZORPAY_KEY;

  const {
    _id,
    name,
    description,
    genre,
    price,
    thumbnailphoto,
    availableCopies,
    author,
  } = book;

  const stock = getStockVariant(availableCopies);
  const outOfStock = !availableCopies || availableCopies <= 0;

  const handleDetails = () => navigate(`/book/${_id}`);

  const handleBorrow = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (outOfStock) {
      toast.info("This book is currently out of stock.");
      return;
    }
    navigate("/borrow", { state: { book } });
  };

  const initPay = (order) => {
    if (!window.Razorpay) {
      toast.error("Payment gateway is still loading. Please try again.");
      return;
    }

    const options = {
      key: razorKey,
      amount: order.amount,
      currency: order.currency,
      name: "LibraVerse",
      description: `Purchase: ${name}`,
      order_id: order.id,
      handler: async (response) => {
        try {
          const verifyRes = await api.post("/verify-payment", {
            ...response,
            book_id: _id,
            user_id: user._id,
          });

          if (verifyRes.data.success) {
            toast.success(`Payment successful for "${name}"`);
          } else {
            toast.error("Payment verification failed");
          }
        } catch (err) {
          console.error(err);
          toast.error("Error verifying payment");
        }
      },
      theme: { color: "#3730A3" },
      modal: {
        ondismiss: () => toast.info("Payment cancelled."),
      },
      prefill: {
        name: user?.fullname || "",
        email: user?.email || "",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const handleBuy = async () => {
    if (!user) return navigate("/login");
    if (outOfStock) {
      toast.info("This book is currently out of stock.");
      return;
    }

    try {
      setBuying(true);
      const res = await api.post("/create-order", {
        user_id: user._id,
        book_id: _id,
      });

      if (!res.data.success) {
        toast.error("Failed to create order");
        return;
      }

      initPay(res.data.order);
    } catch (error) {
      console.error(error);
      toast.error("Payment initialization failed");
    } finally {
      setBuying(false);
    }
  };

  const authorName = author?.fullname || "Unknown Author";
  const authorInitial = authorName.charAt(0).toUpperCase();

  return (
    <article className="group bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden flex flex-col h-full shadow-2xs hover:shadow-editorial-lg hover:border-[#D3CBBE] hover:-translate-y-1 transition-all duration-300">
      {/* Studio Cover Stage */}
      <div
        onClick={handleDetails}
        className="relative h-64 bg-gradient-to-b from-[#F4F1EA] to-[#EAE5DA] flex items-center justify-center p-6 overflow-hidden cursor-pointer"
      >
        {/* Genre Badge */}
        {genre && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-[#E7E2D9] text-[#14181F] text-[11px] font-semibold tracking-wide uppercase shadow-2xs">
            {genre}
          </span>
        )}

        {/* Stock Badge */}
        <div className="absolute top-3 right-3 z-10">
          <StatusBadge variant={stock.variant} dot className="bg-white/90 backdrop-blur-sm shadow-2xs">
            {stock.label}
          </StatusBadge>
        </div>

        {/* Cover with subtle book-spine depth */}
        <div className="relative h-44 w-32 sm:w-36 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-1">
          <img
            src={thumbnailphoto || FALLBACK_COVER}
            alt={name}
            loading="lazy"
            decoding="async"
            width="144"
            height="176"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_COVER;
            }}
            className="w-full h-full object-cover rounded-md book-cover-shadow bg-white"
          />
        </div>

        {/* Hover Quick-View Affordance */}
        <div className="absolute bottom-3 right-3 z-10 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <span className="inline-flex items-center gap-1 bg-[#14181F]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
            Details <ArrowUpRight size={12} />
          </span>
        </div>
      </div>

      {/* Book Info */}
      <div className="p-5 flex flex-col flex-1">
        <h3
          onClick={handleDetails}
          className="font-display text-lg font-semibold text-[#14181F] leading-snug line-clamp-1 cursor-pointer hover:text-indigo-700 transition-colors"
          title={name}
        >
          {name}
        </h3>

        <p className="text-xs text-[#6B7280] mt-1.5 line-clamp-2 leading-relaxed min-h-[2.5rem]">
          {description || "Explore this curated title in our digital library."}
        </p>

        {/* Author Row */}
        <div className="flex items-center gap-2 mt-3.5">
          <div className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold flex items-center justify-center shrink-0">
            {authorInitial}
          </div>
          <span className="text-xs font-medium text-[#525B6A] truncate">
            {authorName}
          </span>
        </div>

        {/* Price + Actions Footer */}
        <div className="mt-auto pt-4 border-t border-[#F0ECE4] flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#858E9E]">
              Price
            </p>
            <p className="text-lg font-bold text-[#14181F] tabular-nums leading-tight">
              ₹{Number(price || 0).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleBorrow}
              disabled={outOfStock}
              title="Borrow for 15 days"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-50 hover:bg-amber-400 text-amber-800 hover:text-[#14181F] border border-amber-200/80 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <BookOpen size={13} />
              Borrow
            </button>
            <button
              type="button"
              onClick={handleBuy}
              disabled={buying || outOfStock}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#14181F] hover:bg-indigo-700 text-white disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {buying ? (
                <Loader2 size={13} className="animate-spin" />
              ) : (
                <ShoppingBag size={13} />
              )}
              Buy
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default memo(BookCard);
