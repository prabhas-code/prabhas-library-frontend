import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Search, SlidersHorizontal, BookOpen } from "lucide-react";
import { toast } from "react-toastify";
import BookCard from "../books/BookCard";
import EmptyState from "../ui/EmptyState";
import { BookGridSkeleton } from "../ui/Skeleton";
import api from "../../services/api";

const SearchResults = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [results, setResults] = useState(state?.results || []);
  const [activeQuery, setActiveQuery] = useState(state?.query || "");
  const [inputQuery, setInputQuery] = useState(state?.query || "");
  const [loading, setLoading] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [sortBy, setSortBy] = useState("relevance");

  useEffect(() => {
    setResults(state?.results || []);
    setActiveQuery(state?.query || "");
    setInputQuery(state?.query || "");
    setSelectedGenre("All");
  }, [state]);

  const runSearch = async (e) => {
    e.preventDefault();
    const trimmed = inputQuery.trim();
    if (!trimmed) {
      toast.warning("Please enter a keyword to search.");
      return;
    }

    try {
      setLoading(true);
      const res = await api.get("/searchbooks", { params: { query: trimmed } });
      setResults(res.data.books || []);
      setActiveQuery(trimmed);
      setSelectedGenre("All");
    } catch (err) {
      console.error(err);
      toast.error("Search failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const genres = useMemo(() => {
    const set = new Set();
    results.forEach((b) => b.genre && set.add(b.genre.trim()));
    return ["All", ...Array.from(set)];
  }, [results]);

  const filtered = useMemo(() => {
    let list =
      selectedGenre === "All"
        ? [...results]
        : results.filter(
            (b) => b.genre?.trim().toLowerCase() === selectedGenre.toLowerCase(),
          );
    if (sortBy === "price-asc") list.sort((a, b) => (a.price || 0) - (b.price || 0));
    if (sortBy === "price-desc") list.sort((a, b) => (b.price || 0) - (a.price || 0));
    if (sortBy === "title") list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    return list;
  }, [results, selectedGenre, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      {/* Header */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B6A] hover:text-[#14181F] mb-5 cursor-pointer transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Explore
      </button>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
            Search Catalog
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            {activeQuery ? (
              <>
                Results for <span className="text-indigo-700">“{activeQuery}”</span>
              </>
            ) : (
              "Search LibraVerse"
            )}
          </h1>
          <p className="text-sm text-[#6B7280] mt-1.5">
            {filtered.length} {filtered.length === 1 ? "book" : "books"} found
          </p>
        </div>

        <form onSubmit={runSearch} className="flex items-center gap-2 w-full lg:max-w-md">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858E9E]"
            />
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Try a title, genre, or topic…"
              className="w-full h-11 pl-10 pr-4 rounded-full bg-white border border-[#E7E2D9] text-sm text-[#14181F] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="h-11 px-5 rounded-full bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>
      </div>

      {/* Filters */}
      {results.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {genres.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setSelectedGenre(g)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedGenre === g
                    ? "bg-[#14181F] text-white"
                    : "bg-white border border-[#E7E2D9] text-[#525B6A] hover:text-[#14181F]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="relative inline-flex items-center self-start sm:self-auto">
            <SlidersHorizontal
              size={14}
              className="absolute left-3 text-[#858E9E] pointer-events-none"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-white border border-[#E7E2D9] rounded-full pl-8 pr-7 py-1.5 text-xs font-semibold text-[#14181F] focus:outline-none cursor-pointer"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title">Title: A → Z</option>
            </select>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {loading ? (
        <BookGridSkeleton count={4} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No matching titles found"
          description="Try broadening your search keywords or browsing our curated library collection."
          actionLabel="Explore All Books"
          onAction={() => navigate("/")}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-up">
          {filtered.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
