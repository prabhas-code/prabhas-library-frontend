import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, CheckCircle2, Calendar, IndianRupee } from "lucide-react";
import { toast } from "react-toastify";
import api from "../../services/api.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";

const MyPurchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await api.get("/mypurchases");
        setPurchases(res.data.purchases || []);
      } catch (error) {
        toast.error("Failed to load your purchases");
        console.error("Error fetching purchases", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPurchases();
  }, []);

  const totalSpent = purchases.reduce(
    (sum, p) => sum + Number(p.amount ?? p.book?.price ?? 0),
    0,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
            Digital Library
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            My Purchases
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Every book you own forever, with instant order receipts.
          </p>
        </div>

        {purchases.length > 0 && (
          <div className="flex items-center gap-3">
            <div className="bg-white border border-[#E7E2D9] rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
              <ShoppingBag size={16} className="text-indigo-600" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#858E9E] font-semibold">
                  Books Owned
                </p>
                <p className="text-sm font-bold text-[#14181F] tabular-nums">
                  {purchases.length}
                </p>
              </div>
            </div>
            <div className="bg-white border border-[#E7E2D9] rounded-2xl px-4 py-2.5 flex items-center gap-2.5">
              <IndianRupee size={16} className="text-emerald-600" />
              <div>
                <p className="text-[10px] uppercase tracking-wider text-[#858E9E] font-semibold">
                  Total Spent
                </p>
                <p className="text-sm font-bold text-[#14181F] tabular-nums">
                  ₹{totalSpent.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-80 rounded-2xl skeleton" />
          ))}
        </div>
      ) : purchases.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="No purchases yet"
          description="Books you buy through LibraVerse will appear here with your payment receipts."
          actionLabel="Browse Collection"
          onAction={() => navigate("/")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {purchases.map((p) => {
            const purchaseDate = new Date(p.createdAt);
            const paid = Number(p.amount ?? p.book?.price ?? 0);

            return (
              <article
                key={p._id}
                className="bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden shadow-2xs hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="h-52 bg-gradient-to-b from-[#F4F1EA] to-[#EAE5DA] flex items-center justify-center p-5 relative">
                  <div className="absolute top-3 right-3">
                    <StatusBadge variant="available" dot>
                      Owned
                    </StatusBadge>
                  </div>
                  <img
                    src={p.book?.thumbnailphoto}
                    alt={p.book?.name}
                    loading="lazy"
                    className="h-40 w-28 object-cover rounded-md book-cover-shadow bg-white"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  {p.book?.genre && (
                    <span className="self-start text-[11px] font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full mb-2">
                      {p.book.genre}
                    </span>
                  )}

                  <h3 className="font-display text-lg font-semibold text-[#14181F] line-clamp-1">
                    {p.book?.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    by {p.book?.author?.fullname || "Unknown Author"}
                  </p>

                  <div className="mt-4 bg-[#FAF9F6] border border-[#EFEAE2] rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#858E9E] inline-flex items-center gap-1">
                        <Calendar size={12} /> Purchased
                      </span>
                      <span className="font-medium text-[#14181F] tabular-nums">
                        {purchaseDate.toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t border-[#EFEAE2]">
                      <span className="text-[#858E9E]">Amount Paid</span>
                      <span className="font-bold text-[#14181F] tabular-nums">
                        ₹{paid.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={14} /> Payment verified
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyPurchases;
