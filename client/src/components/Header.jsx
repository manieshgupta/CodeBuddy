import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronDown, Clock, Sparkles } from "lucide-react";
import BrandMark from "./shared/BrandMark";
import { SPLIT_SHEET_PRESETS, SUPPORTED_LANGUAGES } from "../data/samples";

const Header = ({ onPickExample, onOpenHistory, historyCount = 0 }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSelect = (language, code, label) => {
    setMenuOpen(false);
    onPickExample?.({ language, code, label });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E4E0D8] bg-white/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6 lg:px-8">
        {/* Left: BrandMark + Workspace Label */}
        <div className="flex items-center gap-3">
          <BrandMark to="/" size="sm" />
          <span className="hidden h-5 w-px bg-[#E4E0D8] sm:inline-block" />
          <span className="hidden items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-[#FAF9F6] px-3 py-1 text-xs font-semibold text-[#5C5A55] sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
            Translator Workspace
          </span>
        </div>

        {/* Right: Example Dropdown, History Drawer Button, Home Link */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Try an Example Dropdown */}
          <div ref={menuRef} className="sm:relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold text-[#141413] transition hover:border-[#D5CFC4] hover:bg-[#F2EFE9] sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF4F17]" />
              <span>Try an Example</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#5C5A55] transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute top-full right-4 left-4 z-50 mt-2 max-h-[70vh] origin-top overflow-y-auto rounded-2xl border border-[#E4E0D8] bg-white p-2 shadow-[0_24px_48px_-16px_rgba(20,20,19,0.16)] sm:right-0 sm:left-auto sm:w-72 sm:max-w-[calc(100vw-2rem)] sm:origin-top-right"
              >
                <p className="px-3 pt-1.5 pb-1 font-mono text-[10.5px] font-semibold tracking-wider text-[#8A867E] uppercase">
                  Everyday Presets
                </p>
                {SPLIT_SHEET_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      handleSelect(
                        preset.language,
                        preset.pairs.map((p) => p.code).join("\n"),
                        preset.tabLabel
                      )
                    }
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#141413] transition hover:bg-[#FAF9F6]"
                  >
                    <span className="truncate">{preset.tabLabel}</span>
                    <span className="shrink-0 rounded-md bg-[#F4F2EC] px-2 py-0.5 font-mono text-[10.5px] text-[#5C5A55]">
                      {preset.languageLabel}
                    </span>
                  </button>
                ))}

                <div className="my-1.5 border-t border-[#ECE8DF]" />
                <p className="px-3 pt-1 pb-1 font-mono text-[10.5px] font-semibold tracking-wider text-[#8A867E] uppercase">
                  By Language
                </p>
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    role="menuitem"
                    onClick={() =>
                      handleSelect(lang.id, lang.code, lang.sampleTitle)
                    }
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#272624] transition hover:bg-[#FAF9F6]"
                  >
                    <span className="truncate">{lang.sampleTitle}</span>
                    <span className="shrink-0 rounded-md bg-[#F4F2EC] px-2 py-0.5 font-mono text-[10.5px] text-[#5C5A55]">
                      {lang.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* History Drawer Button */}
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#141413] transition hover:border-[#D5CFC4] hover:bg-[#FAF9F6] sm:text-sm"
          >
            <Clock className="h-3.5 w-3.5 text-[#5C5A55]" />
            <span className="hidden sm:inline">History</span>
            {historyCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF4F17]/12 px-1.5 font-mono text-[11px] font-bold text-[#FF4F17]">
                {historyCount}
              </span>
            )}
          </button>

          {/* Back to Landing Page */}
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#5C5A55] transition hover:border-[#D5CFC4] hover:bg-[#FAF9F6] hover:text-[#141413] sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Home</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
