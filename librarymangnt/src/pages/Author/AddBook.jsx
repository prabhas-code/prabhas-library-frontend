import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Sparkles, Upload, Loader2, BookPlus } from "lucide-react";
import api from "../../services/api.js";

const AddBook = () => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    author: user?.fullname || "",
    genre: "",
    availableCopies: "",
    description: "",
    price: "",
  });
  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnail(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!thumbnail) {
      toast.error("Please upload a book cover image");
      return;
    }

    const form = new FormData();
    Object.keys(formData).forEach((key) => form.append(key, formData[key]));
    form.append("thumbnail", thumbnail);

    try {
      setLoading(true);
      const res = await api.post("/createbook", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success(res.data.message || "Book published successfully!");
      navigate("/author-dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to publish book.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAI = async () => {
    if (!formData.name.trim()) {
      toast.warning("Enter the book title first so AI can draft a synopsis.");
      return;
    }

    setAiLoading(true);
    try {
      const res = await api.post("/ai/generate-description", {
        title: formData.name,
        genre: formData.genre,
      });
      setFormData((prev) => ({ ...prev, description: res.data.description }));
      toast.success("AI description generated!");
    } catch (error) {
      console.error("Unexpected AI error:", error);
      toast.error("Couldn't generate description right now.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto animate-fade-up">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
          Publishing Studio
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
          Add a new book
        </h1>
        <p className="text-sm text-[#6B7280] mt-1">
          Share your title with LibraVerse readers. Use AI to polish your
          description in seconds.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        {/* Main Details */}
        <div className="lg:col-span-8 bg-white border border-[#E7E2D9] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Book Title
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. The Midnight Library"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Author Name
              </label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Genre
              </label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                placeholder="Fiction, Sci-Fi…"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Price (₹)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                placeholder="499"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none tabular-nums"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Available Copies
              </label>
              <input
                type="number"
                name="availableCopies"
                value={formData.availableCopies}
                onChange={handleChange}
                min="0"
                placeholder="10"
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none tabular-nums"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#525B6A]">
                Description / Synopsis
              </label>
              <button
                type="button"
                onClick={handleGenerateAI}
                disabled={aiLoading}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full transition-colors cursor-pointer disabled:opacity-50"
              >
                {aiLoading ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  <Sparkles size={13} />
                )}
                {aiLoading ? "Drafting…" : "Generate with AI"}
              </button>
            </div>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a compelling summary that draws readers in…"
              rows={6}
              className="w-full p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Cover Upload Sidebar */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#E7E2D9] rounded-3xl p-6 shadow-2xs">
            <label className="block text-xs font-semibold text-[#525B6A] mb-3">
              Book Cover Image
            </label>

            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5CFC4] hover:border-indigo-400 bg-[#FAF9F6] p-6 cursor-pointer transition-colors text-center">
              {preview ? (
                <img
                  src={preview}
                  alt="Cover preview"
                  className="w-40 aspect-[2/3] object-cover rounded-lg book-cover-shadow bg-white mb-3"
                />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Upload size={22} />
                </div>
              )}
              <span className="text-xs font-semibold text-[#14181F]">
                {thumbnail ? "Change cover image" : "Click to upload cover"}
              </span>
              <span className="text-[11px] text-[#858E9E] mt-1">
                PNG, JPG, or WEBP (2:3 ratio recommended)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#14181F] to-indigo-900 hover:from-indigo-700 hover:to-indigo-600 text-white text-sm font-semibold shadow-md transition-all disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Publishing…
              </>
            ) : (
              <>
                <BookPlus size={17} />
                Publish Book
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBook;
