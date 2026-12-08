import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { USE_CASES } from "../../data/samples";

const UseCaseSwitcher = () => {
  const [activeId, setActiveId] = useState(USE_CASES[0].id);
  const navigate = useNavigate();

  const current = USE_CASES.find((item) => item.id === activeId) || USE_CASES[0];

  const handleTrySample = () => {
    navigate("/explainer", {
      state: {
        sampleLanguage: current.sampleLanguage,
        sampleCode: current.sampleCode,
      },
    });
  };

  return (
    <section
      id="who-its-for"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-violet-300 uppercase">
          Who It&apos;s For
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
          Made for anyone curious about{" "}
          <span className="cb-gradient-text">how code works</span>
        </h2>
        <p className="mt-4 text-base text-slate-400 sm:text-lg">
          Whether it&apos;s your first week learning or your fiftieth project,
          CodeBuddy meets you where you are.
        </p>
      </div>

      {/* Responsive Tab Strip */}
      <div
        role="tablist"
        aria-label="CodeBuddy use cases"
        className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
      >
        {USE_CASES.map((item) => {
          const isActive = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`cursor-pointer rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? "border-indigo-400/45 bg-indigo-500/20 text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.6)]"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Animated Content Card */}
      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="cb-glass-card grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
          >
            {/* Left Copy Column */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div>
                <span className="inline-flex rounded-full border border-indigo-400/25 bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-200">
                  {current.badge}
                </span>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {current.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {current.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-indigo-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleTrySample}
                  className="cb-btn-primary cursor-pointer rounded-xl px-5 py-3 text-sm"
                >
                  Try it with a sample snippet
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Visual Quote & Code Preview */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#080A12]/90 p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-wide text-indigo-300 uppercase">
                    {current.previewTitle}
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] uppercase text-slate-300">
                    {current.sampleLanguage === "cpp"
                      ? "C++"
                      : current.sampleLanguage}
                  </span>
                </div>

                <pre className="mt-4 overflow-x-auto rounded-xl border border-white/[0.06] bg-[#0D101B] p-3.5 font-mono text-xs leading-relaxed text-slate-300">
                  {current.sampleCode}
                </pre>
              </div>

              <div className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-4">
                <Quote className="h-4 w-4 text-indigo-300" />
                <p className="mt-2 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  &ldquo;{current.previewQuote}&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default UseCaseSwitcher;
