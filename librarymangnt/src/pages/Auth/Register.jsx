import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  User,
  AtSign,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BookOpen,
  PenTool,
  Camera,
  Loader2,
  ArrowRight,
} from "lucide-react";
import api from "../../services/api";
import BrandLogo from "../../components/ui/BrandLogo";
import LibImg2 from "../../assets/Lib img2.webp";

const Register = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
    gender: "",
    role: "user",
  });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      if (profilePhoto) {
        data.append("profilePhoto", profilePhoto);
      }

      const res = await api.post("/register", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Account created! Please sign in.");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error(error);
      const errMsg =
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message || "Registration failed";
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAF9F6]">
      {/* Left Visual Panel */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-[#0F131A] overflow-hidden items-end p-12">
        <img
          src={LibImg2}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-[#0B0F17]/60 to-[#312E81]/35" />

        <div className="relative z-10 max-w-sm space-y-4">
          <BrandLogo variant="light" size="lg" showTagline />
          <h1 className="font-display text-4xl font-semibold text-white leading-tight pt-4">
            Welcome to LibraVerse.
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Join a thriving community of readers and independent authors. Borrow
            for free, own what you love, or publish your own catalog.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-lg animate-fade-up">
          <div className="lg:hidden mb-6 flex justify-center">
            <Link to="/">
              <BrandLogo size="lg" showTagline />
            </Link>
          </div>

          <div className="bg-white border border-[#E7E2D9] rounded-3xl p-7 sm:p-9 shadow-editorial">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
                Get Started
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#14181F]">
                Create your account
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selector */}
              <div>
                <label className="block text-xs font-semibold text-[#525B6A] mb-2">
                  I am joining as a…
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, role: "user" }))}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      formData.role === "user"
                        ? "border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-500/20"
                        : "border-[#E7E2D9] bg-[#FAF9F6] text-[#525B6A] hover:border-[#CFC8BC]"
                    }`}
                  >
                    <BookOpen size={18} className="shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">Reader</p>
                      <p className="text-[11px] opacity-75">Borrow & buy books</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData((p) => ({ ...p, role: "author" }))}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      formData.role === "author"
                        ? "border-indigo-600 bg-indigo-50/70 text-indigo-900 ring-2 ring-indigo-500/20"
                        : "border-[#E7E2D9] bg-[#FAF9F6] text-[#525B6A] hover:border-[#CFC8BC]"
                    }`}
                  >
                    <PenTool size={18} className="shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">Author</p>
                      <p className="text-[11px] opacity-75">Publish & track sales</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Name & Username */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858E9E]"
                  />
                  <input
                    type="text"
                    name="fullname"
                    placeholder="Full Name"
                    value={formData.fullname}
                    onChange={handleChange}
                    className="w-full h-11 pl-10 pr-3 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
                    required
                  />
                </div>
                <div className="relative">
                  <AtSign
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858E9E]"
                  />
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full h-11 pl-10 pr-3 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858E9E]"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-11 pl-10 pr-3 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
                  required
                />
              </div>

              {/* Password + Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#858E9E]"
                  />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full h-11 pl-10 pr-10 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] placeholder:text-[#858E9E] focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#858E9E] hover:text-[#14181F] cursor-pointer"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm text-[#14181F] focus:bg-white focus:border-indigo-500 focus:outline-none cursor-pointer"
                  required
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>

              {/* Optional Avatar Upload */}
              <label className="flex items-center gap-3.5 p-3 rounded-2xl border border-dashed border-[#D5CFC4] hover:border-indigo-400 bg-[#FAF9F6] cursor-pointer transition-colors">
                <div className="w-11 h-11 rounded-full bg-white border border-[#E7E2D9] flex items-center justify-center overflow-hidden shrink-0 text-[#858E9E]">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Camera size={18} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[#14181F] truncate">
                    {profilePhoto ? profilePhoto.name : "Upload profile photo (optional)"}
                  </p>
                  <p className="text-[11px] text-[#858E9E]">PNG, JPG or WEBP</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-700 to-indigo-600 hover:from-indigo-800 hover:to-indigo-700 text-white text-sm font-semibold shadow-md transition-all disabled:opacity-60 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Creating account…
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            <p className="text-center text-sm text-[#6B7280] mt-5">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-indigo-700 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
