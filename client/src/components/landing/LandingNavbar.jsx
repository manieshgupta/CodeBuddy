import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import BrandMark from "../shared/BrandMark";

const NAV_LINKS = [
  { label: "Live Demo", href: "#live-demo" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Who It's For", href: "#who-its-for" },
];

const LandingNavbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-6">
      <header className="cb-pill-nav mx-auto flex max-w-4xl items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5">
        <BrandMark to="/" size="sm" />

        {/* Desktop Anchor Links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-medium text-[#5C5A55] transition-colors hover:bg-[#F4F2EC] hover:text-[#141413]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden md:flex">
          <Link
            to="/explainer"
            className="cb-btn-vermilion rounded-full px-5 py-2 text-sm"
          >
            <span>Open CodeBuddy</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-1.5 md:hidden">
          <Link
            to="/explainer"
            className="cb-btn-vermilion rounded-full px-3.5 py-1.5 text-xs"
          >
            <span>Open</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E4E0D8] bg-[#FAF9F6] text-[#141413] transition hover:bg-[#F2EFE9]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-4xl rounded-3xl border border-[#E4E0D8] bg-white p-3 shadow-[0_24px_48px_-16px_rgba(20,20,19,0.14)] md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-2xl px-4 text-sm font-semibold text-[#141413] transition hover:bg-[#F4F2EC]"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/explainer"
              onClick={() => setMobileOpen(false)}
              className="cb-btn-vermilion mt-2 w-full rounded-2xl px-4 py-2.5 text-sm"
            >
              <span>Open CodeBuddy</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
};

export default LandingNavbar;
