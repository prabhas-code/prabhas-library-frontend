import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpenCheck, Calendar, CheckCircle2, AlertCircle } from "lucide-react";
import api from "../../services/api.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const Returned = () => {
  const [returnedBooks, setReturnedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReturnedBooks = async () => {
      try {
        const response = await api.get("/user/returned/books");
        setReturnedBooks(response.data.returnedBooks || []);
      } catch (error) {
        console.error("Error fetching returned books", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReturnedBooks();
  }, []);

  const onTimeCount = returnedBooks.filter((item) => {
    const borrowDate = new Date(item.createdAt);
    const returnDate = new Date(item.updatedAt);
    const dueDate = new Date(borrowDate.getTime() + 15 * 24 * 60 * 60 * 1000);
    return returnDate <= dueDate;
  }).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 mb-1.5">
            Reading Archive
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            Returned Books
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            A complete timeline of books you’ve read and returned.
          </p>
        </div>

        {returnedBooks.length > 0 && (
          <div className="flex items-center gap-2.5">
            <StatusBadge variant="neutral">
              {returnedBooks.length} returned
            </StatusBadge>
            <StatusBadge variant="available" dot>
              {onTimeCount} on time
            </StatusBadge>
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-80 rounded-2xl skeleton" />
          ))}
        </div>
      ) : returnedBooks.length === 0 ? (
        <EmptyState
          icon={BookOpenCheck}
          title="No returned books yet"
          description="Once you finish reading and return borrowed books, they'll be neatly archived here."
          actionLabel="Explore Catalog"
          onAction={() => navigate("/")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {returnedBooks.map((item) => {
            const borrowDate = new Date(item.createdAt);
            const returnDate = new Date(item.updatedAt);
            const dueDate = new Date(
              borrowDate.getTime() + 15 * 24 * 60 * 60 * 1000,
            );
            const lateDays =
              returnDate > dueDate
                ? Math.ceil((returnDate - dueDate) / (1000 * 60 * 60 * 24))
                : 0;

            return (
              <article
                key={item._id}
                className="bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden shadow-2xs hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="h-52 bg-gradient-to-b from-[#F4F1EA] to-[#EAE5DA] flex items-center justify-center p-5 relative">
                  <div className="absolute top-3 right-3">
                    {lateDays > 0 ? (
                      <StatusBadge variant="out" dot>
                        {lateDays}d late
                      </StatusBadge>
                    ) : (
                      <StatusBadge variant="available" dot>
                        On time
                      </StatusBadge>
                    )}
                  </div>
                  <img
                    src={item.book_id?.thumbnailphoto}
                    alt={item.book_id?.name}
                    loading="lazy"
                    className="h-40 w-28 object-cover rounded-md book-cover-shadow bg-white"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="font-display text-lg font-semibold text-[#14181F] line-clamp-1">
                    {item.book_id?.name}
                  </h2>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    by {item.book_id?.author?.fullname || "Unknown Author"}
                  </p>

                  <div className="mt-4 bg-[#FAF9F6] border border-[#EFEAE2] rounded-xl p-3 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-[#858E9E] inline-flex items-center gap-1">
                        <Calendar size={12} /> Issued
                      </span>
                      <span className="font-medium text-[#14181F] tabular-nums">
                        {formatDate(borrowDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#858E9E]">Due Date</span>
                      <span className="font-medium text-[#14181F] tabular-nums">
                        {formatDate(dueDate)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-1.5 border-t border-[#EFEAE2]">
                      <span className="text-[#858E9E]">Returned</span>
                      <span className="font-semibold text-[#14181F] tabular-nums">
                        {formatDate(returnDate)}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`mt-auto pt-4 inline-flex items-center gap-1.5 text-xs font-semibold ${
                      lateDays > 0 ? "text-rose-600" : "text-emerald-700"
                    }`}
                  >
                    {lateDays > 0 ? (
                      <>
                        <AlertCircle size={14} /> Returned {lateDays} day
                        {lateDays > 1 ? "s" : ""} past due
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={14} /> Returned in good standing
                      </>
                    )}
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

export default Returned;
