import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles } from "lucide-react";
import BrandMark from "./shared/BrandMark";

const Header = () => {
  return (
    <header className="cb-glass-nav sticky top-0 z-40 w-full">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMark to="/" />
          <span className="hidden h-5 w-px bg-white/10 sm:inline-block" />
          <span className="hidden items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/12 px-2.5 py-1 text-xs font-semibold text-indigo-200 sm:inline-flex">
            <Sparkles className="h-3 w-3 text-sky-300" />
            Code Explainer
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            4 Languages Ready
          </span>

          <Link
            to="/"
            className="cb-btn-secondary rounded-xl px-3.5 py-2 text-xs sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
