import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import { toast } from "react-toastify";
import {
  LayoutDashboard,
  Plus,
  BookOpen,
  Menu,
  X,
  IndianRupee,
  LogOut,
  User,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import api from "../../services/api.js";
import { logoutUser } from "../../redux/slices/authSlice";
import BrandLogo from "../../components/ui/BrandLogo.jsx";
import LogoutPopUp from "../../components/ui/LogoutPopUp.jsx";

const NAV_ITEMS = [
  { path: "/author-dashboard", label: "Overview", icon: LayoutDashboard },
  { path: "/createbook", label: "Add New Book", icon: Plus },
  { path: "/mybooks", label: "My Catalog", icon: BookOpen },
  { path: "/mysales", label: "Sales & Revenue", icon: IndianRupee },
  { path: "/profile", label: "Profile Settings", icon: User },
];

const AuthorLayout = () => {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutPopUp, setShowLogoutPopUp] = useState(false);

  const handleLogout = async () => {
    try {
      await api.post("/logout");
    } catch (err) {
      console.error(err);
    } finally {
      setShowLogoutPopUp(false);
      dispatch(logoutUser());
      toast.success("Signed out successfully");
      navigate("/login");
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-[#14181F]">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64 bg-[#0F131A] text-white flex flex-col z-40 transition-transform duration-300 ease-out border-r border-white/10 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNavigate("/author-dashboard")}
            className="cursor-pointer"
          >
            <BrandLogo variant="light" size="md" showTagline />
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-4 pt-6 pb-2">
          <p className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-3">
            Author Studio
          </p>
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNavigate(item.path)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/30"
                      : "text-slate-300 hover:bg-white/8 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center overflow-hidden shrink-0">
              {user?.profilephoto ? (
                <img
                  src={user.profilephoto}
                  alt={user.fullname}
                  className="w-full h-full object-cover"
                />
              ) : (
                (user?.fullname || user?.username || "A").charAt(0).toUpperCase()
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {user?.fullname || user?.username}
              </p>
              <p className="text-[11px] text-slate-400 truncate">Author</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowLogoutPopUp(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white/6 hover:bg-rose-600 text-slate-200 hover:text-white text-sm font-medium transition-colors cursor-pointer"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 h-16 bg-[#FAF9F6]/90 backdrop-blur-xl border-b border-[#E7E2D9] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="md:hidden p-2 rounded-xl bg-white border border-[#E7E2D9] text-[#14181F] cursor-pointer"
            >
              <Menu size={19} />
            </button>
            <p className="text-sm font-semibold text-[#14181F] truncate">
              Welcome back,{" "}
              <span className="text-indigo-700">
                {user?.fullname?.split(" ")[0] || user?.username || "Author"}
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleNavigate("/createbook")}
            className="inline-flex items-center gap-1.5 bg-[#14181F] hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer shrink-0"
          >
            <Plus size={15} />
            <span className="hidden sm:inline">Publish Book</span>
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {showLogoutPopUp && (
        <LogoutPopUp
          onConfirm={handleLogout}
          onCancel={() => setShowLogoutPopUp(false)}
        />
      )}
    </div>
  );
};

export default AuthorLayout;
