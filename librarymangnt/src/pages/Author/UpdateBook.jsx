import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { ArrowLeft, Loader2, Save, Upload } from "lucide-react";
import api from "../../services/api.js";
import Loader from "../../components/ui/Loader.jsx";

const UpdateBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await api.get("/books");
        const found = res.data.books.find((b) => b._id === id);
        if (found) {
          setBook({
            name: found.name || "",
            genre: found.genre || "",
            description: found.description || "",
            price: found.price || "",
            availableCopies: found.availableCopies ?? 0,
            thumbnailphoto: found.thumbnailphoto || "",
            _id: found._id,
          });
          setPreview(found.thumbnailphoto || "");
        } else {
          toast.error("Book not found");
          navigate("/mybooks");
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch book details");
        navigate("/mybooks");
      }
    };
    fetchBook();
  }, [id, navigate]);

  const handleChange = (e) => {
    setBook((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
    if (!book?.name || !book?.genre) {
      toast.error("Please fill in title and genre");
      return;
    }

    const formData = new FormData();
    formData.append("name", book.name);
    formData.append("genre", book.genre);
    formData.append("description", book.description || "");
    formData.append("price", book.price || "");
    formData.append("availableCopies", book.availableCopies || 0);
    if (thumbnail) {
      formData.append("file", thumbnail);
    }

    try {
      setLoading(true);
      const res = await api.put(`/updatebook/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(res.data.message || "Book updated successfully!");
      navigate("/mybooks");
    } catch (err) {
      console.error("update error", err);
      toast.error(err.response?.data || "Failed to update book");
    } finally {
      setLoading(false);
    }
  };

  if (!book) return <Loader fullScreen={false} label="Loading book…" />;

  return (
    <div className="max-w-5xl mx-auto animate-fade-up">
      <button
        type="button"
        onClick={() => navigate("/mybooks")}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#525B6A] hover:text-[#14181F] mb-5 cursor-pointer"
      >
        <ArrowLeft size={16} />
        Back to My Books
      </button>

      <div className="mb-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-1.5">
          Edit Publication
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
          Update book details
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-8 bg-white border border-[#E7E2D9] rounded-3xl p-6 sm:p-8 shadow-2xs space-y-5">
          <div>
            <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
              Book Title
            </label>
            <input
              type="text"
              name="name"
              value={book.name}
              onChange={handleChange}
              className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Genre
              </label>
              <input
                type="text"
                name="genre"
                value={book.genre}
                onChange={handleChange}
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
                value={book.price}
                onChange={handleChange}
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Available Copies
              </label>
              <input
                type="number"
                name="availableCopies"
                value={book.availableCopies}
                onChange={handleChange}
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
              Description
            </label>
            <textarea
              name="description"
              value={book.description}
              onChange={handleChange}
              rows={6}
              className="w-full p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:outline-none resize-none"
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#E7E2D9] rounded-3xl p-6 shadow-2xs">
            <label className="block text-xs font-semibold text-[#525B6A] mb-3">
              Cover Image
            </label>
            <label className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5CFC4] hover:border-indigo-400 bg-[#FAF9F6] p-6 cursor-pointer transition-colors text-center">
              {preview ? (
                <img
                  src={preview}
                  alt={book.name}
                  className="w-40 aspect-[2/3] object-cover rounded-lg book-cover-shadow bg-white mb-3"
                />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Upload size={22} />
                </div>
              )}
              <span className="text-xs font-semibold text-[#14181F]">
                Replace cover image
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
            className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold shadow-md transition-all disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Saving…
              </>
            ) : (
              <>
                <Save size={17} />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateBook;
