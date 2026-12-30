import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { IndianRupee, ShoppingBag, TrendingUp } from "lucide-react";
import api from "../../services/api.js";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { DashboardSkeleton } from "../../components/ui/Skeleton.jsx";

const MySales = () => {
  const [sales, setSales] = useState([]);
  const [stats, setStats] = useState({ totalSales: 0, totalEarnings: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSales = async () => {
      try {
        setLoading(true);
        const res = await api.get("/mysales");
        setSales(res.data.sales || []);
        setStats({
          totalSales: res.data.totalSales || 0,
          totalEarnings: res.data.totalEarnings || 0,
        });
      } catch (error) {
        toast.error("Failed to load sales data");
        console.error("Error fetching sales", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSales();
  }, []);

  if (loading) return <DashboardSkeleton />;

  const avgOrder =
    stats.totalSales > 0 ? Math.round(stats.totalEarnings / stats.totalSales) : 0;

  return (
    <div className="max-w-7xl mx-auto animate-fade-up">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
          Revenue Ledger
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
          My Sales
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Track every verified purchase across your published catalog.
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
        <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
              Total Sales
            </span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <ShoppingBag size={18} />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
            {stats.totalSales}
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
            ₹{Number(stats.totalEarnings || 0).toLocaleString("en-IN")}
          </p>
        </div>

        <div className="bg-white border border-[#E7E2D9] rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#858E9E]">
              Avg. Sale Value
            </span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <TrendingUp size={18} />
            </div>
          </div>
          <p className="font-display text-3xl font-bold text-[#14181F] tabular-nums">
            ₹{avgOrder.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Ledger Table */}
      {sales.length === 0 ? (
        <EmptyState
          icon={IndianRupee}
          title="No sales yet"
          description="When readers purchase your books, verified orders and payouts will appear right here."
        />
      ) : (
        <div className="bg-white border border-[#E7E2D9] rounded-3xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#FAF9F6] border-b border-[#E7E2D9] text-[11px] font-bold uppercase tracking-wider text-[#858E9E]">
                <tr>
                  <th className="px-6 py-4">Book Title</th>
                  <th className="px-6 py-4">Buyer</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0ECE4]">
                {sales.map((s) => (
                  <tr
                    key={s._id}
                    className="hover:bg-[#FAF9F6]/70 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-[#14181F]">
                      {s.book?.name || "Removed Book"}
                    </td>
                    <td className="px-6 py-4 text-[#525B6A]">
                      {s.user?.fullname || "Unknown Reader"}
                    </td>
                    <td className="px-6 py-4 font-bold text-emerald-700 tabular-nums">
                      ₹{Number(s.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-[#6B7280] tabular-nums">
                      {new Date(s.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MySales;
