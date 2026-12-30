import { Link, useLocation } from "react-router-dom";
import { Mail, MapPin, Sparkles, ArrowUpRight } from "lucide-react";
import BrandLogo from "./ui/BrandLogo";

const Footer = () => {
  const location = useLocation();
  if (location.pathname === "/profile" || location.pathname === "/chatbot") {
    return null;
  }

  return (
    <footer className="bg-[#0F131A] text-slate-300 mt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo variant="light" size="md" showTagline />
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Explore curated titles, borrow effortlessly, and discover your
              next favorite read with an intelligent AI Librarian by your side.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Browse Collection
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About LibraVerse
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Reader Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/chatbot"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors"
                >
                  <Sparkles size={13} />
                  AI Librarian
                </Link>
              </li>
            </ul>
          </div>

          {/* Readers */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
              For Authors & Readers
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                >
                  Publish as an Author
                  <ArrowUpRight size={13} className="text-slate-500" />
                </Link>
              </li>
              <li>
                <Link
                  to="/borrowed"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Borrowed Books
                </Link>
              </li>
              <li>
                <Link
                  to="/mypurchases"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  My Purchases
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <span>Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                <a
                  href="mailto:support@libraverse.com"
                  className="hover:text-white transition-colors"
                >
                  support@libraverse.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} LibraVerse. All rights reserved.</p>
          <p>Crafted for curious minds & lifelong readers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
