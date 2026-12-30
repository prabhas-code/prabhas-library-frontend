import { useNavigate } from "react-router-dom";
import { BookOpen, Users, Target, Heart, ArrowRight, Sparkles } from "lucide-react";
import libraryImg from "../../assets/library.jpeg";

const PILLARS = [
  {
    icon: Target,
    title: "Vision",
    desc: "To reimagine digital library access and inspire a lifelong reading culture across every generation.",
  },
  {
    icon: BookOpen,
    title: "Knowledge",
    desc: "Curated collections paired with intelligent recommendations that turn discovery into delight.",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Connecting passionate readers and independent authors inside one open, welcoming ecosystem.",
  },
  {
    icon: Heart,
    title: "Craft",
    desc: "Every screen is designed with calm typography and respect for the joy of reading.",
  },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen animate-fade-up">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <div className="rounded-[28px] bg-gradient-to-br from-[#14181F] via-[#1E223B] to-[#312E81] text-white px-7 py-16 sm:py-20 text-center relative overflow-hidden shadow-editorial-lg">
          <div className="absolute inset-0 hero-grain opacity-60 pointer-events-none" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-5">
              <Sparkles size={13} /> Our Story
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight mb-4">
              A modern sanctuary for <span className="text-amber-300">every reader</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
              LibraVerse bridges timeless storytelling with modern technology —
              making borrowing, buying, and discovering books effortless.
            </p>
          </div>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-6xl mx-auto py-16 sm:py-20 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-14">
        <div className="rounded-3xl overflow-hidden shadow-editorial border border-[#E7E2D9]">
          <img
            src={libraryImg}
            alt="LibraVerse library"
            className="w-full h-80 sm:h-96 object-cover"
          />
        </div>

        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
            Why We Built LibraVerse
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F] leading-tight">
            Learning should feel limitless.
          </h2>
          <p className="text-[#525B6A] leading-relaxed">
            Whether you’re a student tracking down essential references or a
            weekend reader looking for an unforgettable novel, LibraVerse brings
            instant lending, transparent ownership, and AI-guided discovery into
            one serene home.
          </p>
          <p className="text-[#525B6A] leading-relaxed">
            And for independent authors, we provide a focused publishing studio
            to share stories, manage inventory, and track every sale in real
            time.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="text-center mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 mb-2">
            Our Mission
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14181F]">
            Built around four principles
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-[#E7E2D9] rounded-2xl p-6 shadow-2xs hover:shadow-editorial transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-4">
                  <Icon size={21} />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#14181F] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-6">
        <div className="bg-[#14181F] text-white rounded-[28px] p-10 sm:p-14 text-center shadow-editorial-lg">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-3">
            Join the future of reading today
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto mb-7 text-sm sm:text-base">
            Create your free reader or author account in less than a minute.
          </p>
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#14181F] font-semibold px-7 py-3 rounded-full transition-colors cursor-pointer"
          >
            Get Started Free
            <ArrowRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
