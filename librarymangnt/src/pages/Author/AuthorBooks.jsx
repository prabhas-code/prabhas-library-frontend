import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, BookOpen, Plus, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api.js";
import StatusBadge from "../../components/ui/StatusBadge.jsx";
import { getStockVariant } from "../../utils/stock.js";
import EmptyState from "../../components/ui/EmptyState.jsx";
import { BookGridSkeleton } from "../../components/ui/Skeleton.jsx";

const AuthorBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        const res = await api.get("/books");
        setBooks(res.data.books || []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load your books");
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This action cannot be undone.`)) return;
    try {
      await api.delete(`/deletebook/${id}`);
      toast.success("Book deleted successfully");
      setBooks((prev) => prev.filter((book) => book._id !== id));
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to delete book");
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.name?.toLowerCase().includes(q) ||
        b.genre?.toLowerCase().includes(q),
    );
  }, [books, search]);

  return (
    <div className="max-w-7xl mx-auto animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
            Catalog Management
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            My Books
          </h1>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858E9E]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by title or genre…"
              className="w-full h-10 pl-9 pr-4 rounded-full bg-white border border-[#E7E2D9] text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => navigate("/createbook")}
            className="h-10 inline-flex items-center gap-1.5 bg-[#14181F] hover:bg-indigo-700 text-white text-xs font-semibold px-4 rounded-full transition-colors cursor-pointer shrink-0"
          >
            <Plus size={15} />
            New
          </button>
        </div>
      </div>

      {loading ? (
        <BookGridSkeleton count={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title={books.length === 0 ? "Your catalog is empty" : "No matching books"}
          description={
            books.length === 0
              ? "Add your first title to make it available for readers to borrow and purchase."
              : "Try clearing your search filter."
          }
          actionLabel={books.length === 0 ? "Add Book" : "Clear Filter"}
          onAction={() => (books.length === 0 ? navigate("/createbook") : setSearch(""))}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((book) => {
            const stock = getStockVariant(book.availableCopies);
            return (
              <article
                key={book._id}
                className="bg-white border border-[#E7E2D9] rounded-2xl overflow-hidden shadow-2xs hover:shadow-editorial transition-all flex flex-col"
              >
                <div className="h-52 bg-gradient-to-b from-[#F4F1EA] to-[#EAE5DA] flex items-center justify-center p-5 relative">
                  <div className="absolute top-3 right-3">
                    <StatusBadge variant={stock.variant} dot>
                      {stock.label}
                    </StatusBadge>
                  </div>
                  <img
                    src={book.thumbnailphoto}
                    alt={book.name}
                    loading="lazy"
                    className="h-40 w-28 object-cover rounded-md book-cover-shadow bg-white"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="self-start text-[11px] font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full mb-2">
                    {book.genre}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#14181F] line-clamp-1">
                    {book.name}
                  </h3>
                  <p className="text-sm font-bold text-[#14181F] mt-1 tabular-nums">
                    ₹{Number(book.price || 0).toLocaleString("en-IN")}
                  </p>

                  <div className="mt-auto pt-4 flex gap-2 border-t border-[#F0ECE4]">
                    <button
                      type="button"
                      onClick={() => navigate(`/updatebook/${book._id}`)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#F3F0EA] hover:bg-indigo-600 text-[#14181F] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Edit size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(book._id, book.name)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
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

export default AuthorBooks;
