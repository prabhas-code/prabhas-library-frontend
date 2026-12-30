import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, Sparkles } from "lucide-react";
import api from "../../services/api";
import { setUser } from "../../redux/slices/authSlice";
import BrandLogo from "../../components/ui/BrandLogo";
import LibImg1 from "../../assets/Lib img1.webp";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await api.post("/login", formData);
      const userData = response.data.userData;
      dispatch(setUser(userData));

      toast.success(response.data.message || "Welcome back!");

      if (userData.role === "author") {
        navigate("/author-dashboard", { replace: true });
      } else {
        const redirectTo = location.state?.from?.pathname || "/";
        navigate(redirectTo, { replace: true });
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Invalid email or password. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAF9F6]">
      {/* Left Atmospheric Panel */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#0F131A] overflow-hidden items-end p-12">
        <img
          src={LibImg1}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/55 to-[#312E81]/35" />

        <div className="relative z-10 max-w-md space-y-5">
          <BrandLogo variant="light" size="lg" showTagline />
          <h1 className="font-display text-4xl font-semibold text-white leading-tight pt-4">
            Your next great chapter begins here.
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Access your borrowed shelf, purchase timeless favorites, and chat
            with our AI Librarian — all inside one serene digital space.
          </p>
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-amber-300 font-medium">
            <Sparkles size={14} />
            Built for curious readers & independent authors
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md animate-fade-up">
          <div className="lg:hidden mb-8 flex justify-center">
            <Link to="/">
              <BrandLogo size="lg" showTagline />
            </Link>
          </div>

          <div className="bg-white border border-[#E7E2D9] rounded-3xl p-7 sm:p-9 shadow-editorial">
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
                Welcome Back
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#14181F]">
                Sign in to LibraVerse
              </h2>
              <p className="text-sm text-[#6B7280] mt-1">
                Continue reading where you left off.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858E9E]"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-[#525B6A]">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-indigo-700 hover:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858E9E]"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full h-12 pl-11 pr-11 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#858E9E] hover:text-[#14181F] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#14181F] to-indigo-900 hover:from-indigo-700 hover:to-indigo-600 text-white text-sm font-semibold shadow-md transition-all disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-[#6B7280] mt-6">
              New to LibraVerse?{" "}
              <Link
                to="/register"
                className="font-semibold text-indigo-700 hover:underline"
              >
                Create a free account
              </Link>
            </p>
          </div>

          <p className="text-center mt-5">
            <Link
              to="/"
              className="text-xs font-medium text-[#858E9E] hover:text-[#14181F] transition-colors"
            >
              ← Back to Explore Catalog
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
