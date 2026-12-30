import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  BookOpen,
  ShieldCheck,
  Zap,
  ArrowDown,
  SlidersHorizontal,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import BookCard from "../../components/books/BookCard.jsx";
import Pagination from "../../components/ui/Pagination.jsx";
import { BookGridSkeleton } from "../../components/ui/Skeleton.jsx";
import EmptyState from "../../components/ui/EmptyState.jsx";
import api from "../../services/api.js";
import { toast } from "react-toastify";
import LibImg1 from "../../assets/Lib img1.webp";
import LibImg2 from "../../assets/Lib img2.webp";
import LibImg3 from "../../assets/Lib img3.webp";

const carouselItems = [
  {
    image: LibImg1,
    eyebrow: "Curated Digital Library",
    title: "Stories that stay with you.",
    subtitle:
      "Discover timeless classics, modern bestsellers, and indie voices — ready to borrow or own in a single click.",
  },
  {
    image: LibImg2,
    eyebrow: "Instant Borrowing",
    title: "Borrow in seconds. Read anywhere.",
    subtitle:
      "Seamless 15-day loans, automatic due-date reminders, and effortless returns from your personal reader hub.",
  },
  {
    image: LibImg3,
    eyebrow: "AI-Powered Discovery",
    title: "Meet your personal AI Librarian.",
    subtitle:
      "Not sure what to pick next? Get tailored book suggestions based on your mood, genre, or favorite authors.",
  },
];

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: "Curated Catalog",
    desc: "Handpicked titles across every genre",
  },
  {
    icon: Zap,
    title: "Instant Borrow",
    desc: "15-day hassle-free digital lending",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    desc: "Protected payments via Razorpay",
  },
  {
    icon: Sparkles,
    title: "AI Librarian",
    desc: "Smart recommendations anytime",
  },
];

// Lightweight in-memory page cache for snappy pagination
const pageCache = new Map();

const Home = () => {
  const [booksList, setBookList] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeGenre, setActiveGenre] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const catalogRef = useRef(null);
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const getBooksList = async (pageNum = 1, { force = false } = {}) => {
    const cacheKey = `page-${pageNum}`;
    if (!force && pageCache.has(cacheKey)) {
      const cached = pageCache.get(cacheKey);
      setBookList(cached.books);
      setTotalPages(cached.totalPages);
      setPage(cached.currentPage);
      setActiveGenre("All");
      setError(false);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(false);
      const res = await api.get(`/allbooks?page=${pageNum}&limit=8`);
      const data = res.data;
      const books = data.books || [];

      pageCache.set(cacheKey, {
        books,
        totalPages: data.totalPages || 1,
        currentPage: data.currentPage || pageNum,
      });

      setBookList(books);
      setTotalPages(data.totalPages || 1);
      setPage(data.currentPage || pageNum);
      setActiveGenre("All");
    } catch (err) {
      setError(true);
      toast.error("Couldn't load books right now.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getBooksList(1);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % carouselItems.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handlePageChange = (pageNum) => {
    if (pageNum < 1 || pageNum > totalPages || pageNum === page) return;
    getBooksList(pageNum);
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const genres = useMemo(() => {
    const set = new Set();
    booksList.forEach((b) => {
      if (b.genre) set.add(b.genre.trim());
    });
    return ["All", ...Array.from(set)];
  }, [booksList]);

  const displayedBooks = useMemo(() => {
    let list =
      activeGenre === "All"
        ? [...booksList]
        : booksList.filter(
            (b) => b.genre?.trim().toLowerCase() === activeGenre.toLowerCase(),
          );

    switch (sortBy) {
      case "price-asc":
        list.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price-desc":
        list.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "stock":
        list.sort((a, b) => (b.availableCopies || 0) - (a.availableCopies || 0));
        break;
      case "title":
        list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      default:
        break;
    }

    return list;
  }, [booksList, activeGenre, sortBy]);

  const showPreviousSlide = () =>
    setSlide((c) => (c - 1 + carouselItems.length) % carouselItems.length);

  const showNextSlide = () =>
    setSlide((c) => (c + 1) % carouselItems.length);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen">
      {/* ====================== HERO CAROUSEL ====================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 md:pt-7">
        <div
          className="relative rounded-[28px] overflow-hidden shadow-editorial-lg bg-[#0F131A] group"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Featured highlights"
        >
          <div className="relative h-[380px] sm:h-[430px] md:h-[480px]">
            {carouselItems.map((item, index) => {
              const isActive = index === slide;
              return (
                <div
                  key={item.title}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isActive
                      ? "opacity-100 z-10"
                      : "opacity-0 pointer-events-none z-0"
                  }`}
                  aria-hidden={!isActive}
                >
                  <img
                    src={item.image}
                    alt=""
                    fetchPriority={index === 0 ? "high" : "low"}
                    loading={index === 0 ? "eager" : "lazy"}
                    className={`w-full h-full object-cover ${
                      isActive ? "animate-slow-zoom" : ""
                    }`}
                  />
                  {/* Rich directional gradient scrim for razor-sharp contrast */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/90 via-[#0B0F17]/65 to-[#0B0F17]/25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17]/70 via-transparent to-transparent hero-grain" />

                  <div className="absolute inset-0 flex items-center">
                    <div className="px-7 sm:px-12 md:px-16 max-w-2xl">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-5">
                        <Sparkles size={13} />
                        {item.eyebrow}
                      </span>

                      <h1 className="font-display text-3xl sm:text-5xl md:text-[54px] font-semibold text-white leading-[1.08] tracking-tight mb-4">
                        {item.title}
                      </h1>

                      <p className="text-sm sm:text-base md:text-lg text-slate-200/90 leading-relaxed mb-8 max-w-xl">
                        {item.subtitle}
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={scrollToCatalog}
                          className="inline-flex items-center gap-2 bg-white hover:bg-amber-300 text-[#14181F] font-semibold text-sm px-6 py-3 rounded-full shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
                        >
                          Explore Collection
                          <ArrowDown size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(user ? "/chatbot" : "/register")}
                          className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm px-6 py-3 rounded-full transition-all cursor-pointer"
                        >
                          <Sparkles size={15} className="text-amber-300" />
                          {user ? "Ask AI Librarian" : "Start Reading Free"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Arrow Controls */}
            <button
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous slide"
              className="hidden sm:flex absolute left-4 md:left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={showNextSlide}
              aria-label="Next slide"
              className="hidden sm:flex absolute right-4 md:right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full bg-white/12 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-5 left-7 sm:left-12 md:left-16 z-20 flex items-center gap-2">
              {carouselItems.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={idx === slide}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === slide
                      ? "w-10 bg-amber-300"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ====================== VALUE HIGHLIGHTS STRIP ====================== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-[#E7E2D9] rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs hover:border-indigo-200 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                  <Icon size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#14181F] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#6B7280] truncate">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================== COLLECTION CATALOG ====================== */}
      <section
        ref={catalogRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 md:pt-16 pb-10 scroll-mt-24"
      >
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
              Library Collection
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F] tracking-tight">
              Discover your next read
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative inline-flex items-center">
              <SlidersHorizontal
                size={14}
                className="absolute left-3.5 text-[#858E9E] pointer-events-none"
              />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort books"
                className="appearance-none bg-white border border-[#E7E2D9] hover:border-indigo-300 rounded-full pl-9 pr-8 py-2 text-sm font-medium text-[#14181F] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer transition-colors"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="stock">Most Available</option>
                <option value="title">Title: A → Z</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => getBooksList(page, { force: true })}
              aria-label="Refresh books"
              className="h-9 w-9 rounded-full bg-white border border-[#E7E2D9] hover:border-indigo-300 hover:text-indigo-700 text-[#525B6A] flex items-center justify-center transition-colors cursor-pointer"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>

        {/* Genre Filter Pills */}
        {genres.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-4">
            {genres.map((g) => {
              const selected = activeGenre === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setActiveGenre(g)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    selected
                      ? "bg-[#14181F] text-white shadow-sm"
                      : "bg-white border border-[#E7E2D9] text-[#525B6A] hover:text-[#14181F] hover:border-[#CFC8BC]"
                  }`}
                >
                  {g}
                </button>
              );
            })}
          </div>
        )}

        {/* Content */}
        {loading ? (
          <BookGridSkeleton count={8} />
        ) : error ? (
          <EmptyState
            icon={RefreshCw}
            title="Unable to load the catalog"
            description="Something prevented us from reaching the library right now. Please try again in a moment."
            actionLabel="Retry"
            onAction={() => getBooksList(page, { force: true })}
          />
        ) : displayedBooks.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-up">
              {displayedBooks.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>

            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="No books match this filter"
            description="Try switching back to all genres or exploring another page in the catalog."
            actionLabel="Show All Genres"
            onAction={() => setActiveGenre("All")}
          />
        )}
      </section>

      {/* ====================== FLOATING AI LIBRARIAN ====================== */}
      <button
        type="button"
        onClick={() => navigate("/chatbot")}
        aria-label="Open AI Librarian"
        className={`fixed right-5 z-40 group flex items-center gap-2.5 bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white pl-4 pr-5 py-3 rounded-full shadow-xl shadow-indigo-900/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
          user ? "bottom-22 md:bottom-6" : "bottom-6"
        }`}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-300" />
        </span>
        <Sparkles size={17} />
        <span className="text-sm font-semibold">AI Librarian</span>
      </button>
    </div>
  );
};

export default Home;
