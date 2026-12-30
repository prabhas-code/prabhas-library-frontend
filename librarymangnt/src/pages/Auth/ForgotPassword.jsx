import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Mail, KeyRound, ArrowLeft, Loader2 } from "lucide-react";
import api from "../../services/api.js";
import BrandLogo from "../../components/ui/BrandLogo.jsx";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return toast.warning("Please enter your email!");

    try {
      setLoading(true);
      const res = await api.post("/forgot-password", { email });
      toast.success(res.data.message);
      const token = res.data.token;
      navigate(`/reset-password?token=${token}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Error generating reset link");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center px-4 py-10">
      <div className="mb-8">
        <Link to="/">
          <BrandLogo size="lg" />
        </Link>
      </div>

      <div className="w-full max-w-md bg-white border border-[#E7E2D9] rounded-3xl p-8 shadow-editorial animate-fade-up">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-5">
          <KeyRound size={22} />
        </div>
        <h1 className="font-display text-3xl font-semibold text-[#14181F] mb-2">
          Forgot password?
        </h1>
        <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
          Enter your registered email address and we’ll help you reset your
          password right away.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858E9E]"
            />
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Generating link…" : "Continue"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B6A] hover:text-[#14181F]"
          >
            <ArrowLeft size={15} />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
