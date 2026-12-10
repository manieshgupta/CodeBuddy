import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpenText, Code2, Pointer } from "lucide-react";
import { SPLIT_SHEET_PRESETS } from "../../data/samples";

const SplitSheetTranslator = () => {
  const [presetId, setPresetId] = useState(SPLIT_SHEET_PRESETS[0].id);
  const [activeLine, setActiveLine] = useState(1);
  const navigate = useNavigate();

  const preset =
    SPLIT_SHEET_PRESETS.find((item) => item.id === presetId) ||
    SPLIT_SHEET_PRESETS[0];

  const handleSelectPreset = (id) => {
    setPresetId(id);
    setActiveLine(0);
  };

  const handleOpenInWorkspace = () => {
    navigate("/explainer", {
      state: {
        sampleLanguage: preset.language,
        sampleCode: preset.pairs.map((p) => p.code).join("\n"),
      },
    });
  };

  return (
    <section
      id="live-demo"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1 text-xs font-semibold text-[#5C5A55]">
            <Pointer className="h-3.5 w-3.5 text-[#1D4ED8]" />
            Interactive Split-Sheet Translator
          </span>
          <h2 className="font-editorial mt-4 text-4xl leading-[1.06] text-[#141413] sm:text-5xl">
            Hover or tap any line to see it{" "}
            <span className="italic text-[#FF4F17]">click into place.</span>
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[#5C5A55]">
            Every line of code maps directly to a clear sentence on the opposite
            page—no bouncing between search tabs to figure out what a symbol
            means.
          </p>
        </div>

        {/* Preset Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Live translator examples"
          className="flex flex-wrap gap-2"
        >
          {SPLIT_SHEET_PRESETS.map((item) => {
            const isSelected = item.id === preset.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectPreset(item.id)}
                className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isSelected
                    ? "border-[#FF4F17] bg-[#FF4F17] text-white shadow-[0_10px_22px_-10px_rgba(255,79,23,0.55)]"
                    : "border-[#E4E0D8] bg-white text-[#5C5A55] hover:border-[#D5CFC4] hover:text-[#141413]"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Sheet Card */}
      <div className="cb-paper-card mt-8 overflow-hidden rounded-[1.75rem]">
        {/* Top Meta Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D8] bg-[#FAF9F6] px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md border border-[#E4E0D8] bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#141413]">
              {preset.fileName}
            </span>
            <span className="rounded-full bg-[#1D4ED8]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
              {preset.languageLabel}
            </span>
          </div>
          <p className="text-xs font-medium text-[#5C5A55] sm:text-sm">
            {preset.summary}
          </p>
        </div>

        {/* Two Opposite Editorial Pages */}
        <div className="grid grid-cols-1 divide-y divide-[#E4E0D8] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {/* Left Page: Warm-Paper Code Sheet */}
          <div className="min-w-0 bg-[#FDFCFA] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#5C5A55] uppercase">
                <Code2 className="h-3.5 w-3.5 text-[#141413]" />
                Original Code
              </span>
              <span className="text-[11px] text-[#8A867E]">
                Tap or hover a line
              </span>
            </div>

            <div className="space-y-2">
              {preset.pairs.map((pair, idx) => {
                const isActive = idx === activeLine;
                return (
                  <button
                    key={`${preset.id}-code-${idx}`}
                    type="button"
                    onMouseEnter={() => setActiveLine(idx)}
                    onFocus={() => setActiveLine(idx)}
                    onClick={() => setActiveLine(idx)}
                    className={`flex min-h-[44px] w-full cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-left font-mono text-xs transition sm:text-[13px] ${
                      isActive
                        ? "border-[#1D4ED8]/40 bg-[#1D4ED8]/[0.06] text-[#141413] shadow-[0_6px_16px_-10px_rgba(29,78,216,0.3)]"
                        : "border-transparent bg-transparent text-[#46443F] hover:border-[#E4E0D8] hover:bg-white"
                    }`}
                  >
                    <span
                      className={`w-6 shrink-0 select-none text-right text-[11px] font-semibold ${
                        isActive ? "text-[#1D4ED8]" : "text-[#A29D94]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words sm:whitespace-pre">
                      {pair.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Page: Plain-English Reading Sheet */}
          <div className="min-w-0 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#5C5A55] uppercase">
                <BookOpenText className="h-3.5 w-3.5 text-[#15803D]" />
                Plain-English Translation
              </span>
              <span className="rounded-full bg-[#15803D]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                Line 0{activeLine + 1} synced
              </span>
            </div>

            <div className="space-y-2.5">
              {preset.pairs.map((pair, idx) => {
                const isActive = idx === activeLine;
                return (
                  <button
                    key={`${preset.id}-eng-${idx}`}
                    type="button"
                    onMouseEnter={() => setActiveLine(idx)}
                    onFocus={() => setActiveLine(idx)}
                    onClick={() => setActiveLine(idx)}
                    className={`flex min-h-[44px] w-full cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition ${
                      isActive
                        ? "border-[#1D4ED8]/40 bg-[#FAF9F6] shadow-[0_10px_24px_-14px_rgba(29,78,216,0.22)]"
                        : "border-[#F0EDE6] bg-white hover:border-[#E4E0D8]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                        isActive
                          ? "bg-[#1D4ED8] text-white"
                          : "bg-[#F4F2EC] text-[#5C5A55]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="mb-0.5 inline-block text-[11px] font-bold tracking-wide text-[#15803D] uppercase">
                        {pair.tag}
                      </span>
                      <p
                        className={`text-sm leading-relaxed ${
                          isActive
                            ? "font-medium text-[#141413]"
                            : "text-[#5C5A55]"
                        }`}
                      >
                        {pair.english}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E0D8] bg-[#FAF9F6] px-5 py-4 sm:px-6">
          <p className="text-xs text-[#5C5A55] sm:text-sm">
            Want to test your own code or try a different reading level?
          </p>
          <button
            type="button"
            onClick={handleOpenInWorkspace}
            className="cb-btn-vermilion cursor-pointer rounded-full px-5 py-2 text-xs sm:text-sm"
          >
            <span>Open this in CodeBuddy</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SplitSheetTranslator;
