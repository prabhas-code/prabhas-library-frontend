import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, MapPin, Send, ArrowRight, CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message received! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 animate-fade-up">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-2">
          Support
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#14181F] mb-3">
          We’d love to hear from you
        </h1>
        <p className="text-sm sm:text-base text-[#6B7280]">
          Questions about borrowing, publishing, or partnerships? Drop us a note
          and our team will respond shortly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#E7E2D9] rounded-3xl p-7 sm:p-9 shadow-editorial space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="w-full h-11 px-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#525B6A] mb-1.5">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="How can we help?"
              required
              rows="5"
              className="w-full p-4 rounded-xl bg-[#FAF9F6] border border-[#E7E2D9] text-sm focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#14181F] hover:bg-indigo-700 text-white text-sm font-semibold px-7 py-3 rounded-full transition-colors cursor-pointer"
          >
            <Send size={15} />
            Send Message
          </button>

          {submitted && (
            <p className="flex items-center gap-2 text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
              <CheckCircle2 size={16} />
              Thank you! Our team received your note.
            </p>
          )}
        </form>

        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-gradient-to-br from-[#14181F] to-[#312E81] text-white rounded-3xl p-7 sm:p-8 shadow-editorial space-y-5">
            <h2 className="font-display text-2xl font-semibold">
              Direct Contact
            </h2>
            <div className="flex items-start gap-3 text-sm text-slate-200">
              <Mail size={18} className="text-amber-300 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Email us</p>
                <a href="mailto:support@libraverse.com" className="hover:underline">
                  support@libraverse.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-200">
              <MapPin size={18} className="text-amber-300 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Location</p>
                <p>Hyderabad, Telangana, India</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E7E2D9] rounded-3xl p-7 shadow-2xs">
            <h3 className="font-display text-xl font-semibold text-[#14181F] mb-2">
              Want to publish with us?
            </h3>
            <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">
              Authors get an all-in-one studio to upload books, generate AI
              descriptions, and track earnings.
            </p>
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:underline cursor-pointer"
            >
              Join as an Author <ArrowRight size={15} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Contact;
