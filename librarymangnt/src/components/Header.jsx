import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Home,
  BookOpen,
  Clock,
  User,
  ShoppingBag,
  LayoutDashboard,
  Search,
  Sparkles,
  LogOut,
  ChevronDown,
  X,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import BrandLogo from "./ui/BrandLogo";
import LogoutPopUp from "./ui/LogoutPopUp";
import api from "../services/api";
import { logoutUser } from "../redux/slices/authSlice";

const Headers = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [profileOpen, setProfileOpen] = useState(false);
  const [showLogoutPopUp, setShowLogoutPopUp] = useState(false);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setProfileOpen(false);
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setProfileOpen(false);
  }, [location.pathname]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      toast.warning("Enter a book title, genre, or keyword to search.");
      return;
    }

    try {
      setSearching(true);
      const res = await api.get("/searchbooks", {
        params: { query: trimmed },
      });
      navigate("/searchbooks", {
        state: { results: res.data.books || [], query: trimmed },
      });
      setQuery("");
      searchInputRef.current?.blur();
    } catch (error) {
      console.error(error);
      toast.error("Search failed. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (error) {
      console.log(
        "Error during logout:",
        error.response?.data?.error || "Unknown error",
      );
    } finally {
      setShowLogoutPopUp(false);
      dispatch(logoutUser());
      toast.success("Signed out successfully");
      navigate("/login");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
      isActive
        ? "bg-[#14181F] text-white shadow-sm"
        : "text-[#525B6A] hover:text-[#14181F] hover:bg-[#F3F0EA]"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-colors ${
      isActive ? "text-indigo-700 bg-indigo-50/80" : "text-[#6B7280]"
    }`;

  return (
    <>
      {/* ====================== DESKTOP NAVBAR ====================== */}
      <header
        className={`hidden md:block fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF9F6]/90 backdrop-blur-xl border-b border-[#E7E2D9] shadow-sm"
            : "bg-[#FAF9F6]/80 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="cursor-pointer shrink-0 hover:opacity-90 transition-opacity"
            aria-label="LibraVerse Home"
          >
            <BrandLogo size="md" showTagline />
          </button>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="relative flex-1 max-w-md group"
            role="search"
          >
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858E9E] group-focus-within:text-indigo-600 transition-colors pointer-events-none"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search titles, genres, authors…"
              className="w-full h-11 pl-11 pr-20 rounded-full bg-white border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all shadow-2xs"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-11 top-1/2 -translate-y-1/2 p-1 text-[#858E9E] hover:text-[#14181F] cursor-pointer"
              >
                <X size={15} />
              </button>
            ) : (
              <kbd className="hidden lg:inline-flex absolute right-12 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-semibold text-[#858E9E] bg-[#F3F0EA] border border-[#E7E2D9] rounded-md pointer-events-none">
                /
              </kbd>
            )}
            <button
              type="submit"
              disabled={searching}
              aria-label="Submit search"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-[#14181F] hover:bg-indigo-700 text-white flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Search size={14} />
            </button>
          </form>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1.5 shrink-0" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Explore
            </NavLink>

            {!user ? (
              <>
                <NavLink to="/about" className={navLinkClass}>
                  About
                </NavLink>
                <NavLink
                  to="/login"
                  className="ml-2 px-4 py-2 rounded-full text-sm font-semibold text-[#14181F] hover:bg-[#F3F0EA] transition-colors"
                >
                  Sign In
                </NavLink>
                <NavLink
                  to="/register"
                  className="px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white shadow-sm shadow-indigo-900/20 transition-all hover:-translate-y-0.5"
                >
                  Join Free
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/borrowed" className={navLinkClass}>
                  Borrowed
                </NavLink>
                <NavLink to="/returned" className={navLinkClass}>
                  History
                </NavLink>

                {/* Profile Popover */}
                <div className="relative ml-2" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setProfileOpen((open) => !open)}
                    aria-expanded={profileOpen}
                    aria-haspopup="menu"
                    className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white border border-[#E7E2D9] hover:border-indigo-300 transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-800 text-white text-xs font-bold flex items-center justify-center overflow-hidden shrink-0">
                      {user.profilephoto ? (
                        <img
                          src={user.profilephoto}
                          alt={user.fullname || "profile"}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        (user.fullname || user.username || "U")
                          .charAt(0)
                          .toUpperCase()
                      )}
                    </div>
                    <span className="hidden xl:inline text-sm font-semibold text-[#14181F] max-w-[110px] truncate">
                      {user.fullname?.split(" ")[0] || user.username}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`text-[#858E9E] transition-transform duration-200 ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {profileOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2.5 w-60 bg-white border border-[#E7E2D9] rounded-2xl shadow-editorial-lg p-2 animate-scale-in origin-top-right z-50"
                    >
                      <div className="px-3 py-2.5 border-b border-[#F0ECE4] mb-1">
                        <p className="text-sm font-semibold text-[#14181F] truncate">
                          {user.fullname || user.username}
                        </p>
                        <p className="text-xs text-[#858E9E] truncate">
                          {user.email}
                        </p>
                      </div>

                      <NavLink
                        to="/profile"
                        role="menuitem"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#14181F] hover:bg-[#F3F0EA] transition-colors"
                      >
                        <User size={16} className="text-[#525B6A]" />
                        Profile & Settings
                      </NavLink>
                      <NavLink
                        to="/mypurchases"
                        role="menuitem"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#14181F] hover:bg-[#F3F0EA] transition-colors"
                      >
                        <ShoppingBag size={16} className="text-[#525B6A]" />
                        My Purchases
                      </NavLink>
                      <NavLink
                        to="/chatbot"
                        role="menuitem"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#14181F] hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                      >
                        <Sparkles size={16} className="text-indigo-600" />
                        AI Librarian
                      </NavLink>

                      <div className="my-1.5 border-t border-[#F0ECE4]" />

                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileOpen(false);
                          setShowLogoutPopUp(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <LogOut size={16} />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* ====================== MOBILE TOP BAR ====================== */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 h-16 bg-[#FAF9F6]/92 backdrop-blur-xl border-b border-[#E7E2D9] px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="shrink-0 cursor-pointer"
          aria-label="LibraVerse Home"
        >
          <BrandLogo size="sm" />
        </button>

        <form onSubmit={handleSearch} className="relative flex-1 max-w-[200px]">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#858E9E] pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="w-full h-9 pl-8 pr-3 rounded-full bg-white border border-[#E7E2D9] text-xs text-[#14181F] placeholder:text-[#858E9E] focus:border-indigo-500 focus:outline-none"
          />
        </form>

        {user ? (
          <button
            type="button"
            onClick={() => navigate("/profile")}
            aria-label="Profile"
            className="h-9 w-9 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-800 text-white text-xs font-bold flex items-center justify-center overflow-hidden shrink-0 cursor-pointer ring-2 ring-white shadow-sm"
          >
            {user.profilephoto ? (
              <img
                src={user.profilephoto}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              (user.fullname || user.username || "U").charAt(0).toUpperCase()
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="px-3.5 py-1.5 rounded-full bg-[#14181F] text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            Sign In
          </button>
        )}
      </header>

      {/* ====================== MOBILE BOTTOM NAV ====================== */}
      {user && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-xl border-t border-[#E7E2D9] px-2 py-1.5 flex justify-around items-center shadow-[0_-4px_20px_rgba(20,24,31,0.06)]"
        >
          <NavLink to="/" end className={mobileLinkClass}>
            <Home size={19} />
            <span>Explore</span>
          </NavLink>
          <NavLink to="/dashboard" className={mobileLinkClass}>
            <LayoutDashboard size={19} />
            <span>Hub</span>
          </NavLink>
          <NavLink to="/borrowed" className={mobileLinkClass}>
            <BookOpen size={19} />
            <span>Borrowed</span>
          </NavLink>
          <NavLink to="/returned" className={mobileLinkClass}>
            <Clock size={19} />
            <span>History</span>
          </NavLink>
          <NavLink to="/mypurchases" className={mobileLinkClass}>
            <ShoppingBag size={19} />
            <span>Orders</span>
          </NavLink>
        </nav>
      )}

      {/* ====================== LOGOUT POPUP ====================== */}
      {showLogoutPopUp && (
        <LogoutPopUp
          onConfirm={handleLogout}
          onCancel={() => setShowLogoutPopUp(false)}
        />
      )}
    </>
  );
};

export default Headers;
