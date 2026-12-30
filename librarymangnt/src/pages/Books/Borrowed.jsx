import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen } from "lucide-react";
import api from "../../services/api.js";
import BorrowedBooksItem from "../../components/books/ListOfBorrowedBooks";
import EmptyState from "../../components/ui/EmptyState";

const Borrowed = () => {
  const [listOfBorrowedBooks, setListOfBorrowedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBorrowedBooks = async () => {
      try {
        const response = await api.get("/user/borrowed/books");
        setListOfBorrowedBooks(response.data.borrowedBooks || []);
      } catch (error) {
        console.log("error fetching borrowed books", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBorrowedBooks();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
            Active Loans
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            Your Borrowed Books
          </h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Track due dates and return titles anytime before they’re overdue.
          </p>
        </div>
        {listOfBorrowedBooks.length > 0 && (
          <span className="self-start sm:self-auto px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold tabular-nums">
            {listOfBorrowedBooks.length} active
          </span>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-56 rounded-2xl skeleton" />
          ))}
        </div>
      ) : listOfBorrowedBooks.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No borrowed books yet"
          description="Explore the LibraVerse catalog and borrow your first book for a free 15-day reading period."
          actionLabel="Explore Catalog"
          onAction={() => navigate("/")}
        />
      ) : (
        <ul className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {listOfBorrowedBooks.map((item) => (
            <BorrowedBooksItem key={item._id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Borrowed;
