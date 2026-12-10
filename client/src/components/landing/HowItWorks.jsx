import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ClipboardPaste, SlidersHorizontal, BookOpenCheck } from "lucide-react";
import { STORYBOARD_STEPS } from "../../data/samples";

const STEP_ICONS = [ClipboardPaste, SlidersHorizontal, BookOpenCheck];

const HowItWorks = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = STORYBOARD_STEPS[activeIndex];
  const ActiveIcon = STEP_ICONS[activeIndex];

  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="max-w-2xl">
        <span className="inline-flex items-center rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1 text-xs font-semibold text-[#5C5A55]">
          How It Works
        </span>
        <h2 className="font-editorial mt-4 text-4xl leading-[1.06] text-[#141413] sm:text-5xl">
          Three tactile steps from{" "}
          <span className="italic">puzzled</span> to clear.
        </h2>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Mechanical Step Switcher */}
        <div
          role="tablist"
          aria-label="How CodeBuddy works"
          className="flex flex-col gap-3 lg:col-span-5"
        >
          {STORYBOARD_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group relative flex min-h-[44px] w-full cursor-pointer items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                  isActive
                    ? "border-[#141413]/20 bg-white shadow-[0_20px_40px_-15px_rgba(20,20,19,0.1)]"
                    : "border-[#E4E0D8] bg-[#FAF9F6]/70 hover:border-[#D5CFC4] hover:bg-white"
                }`}
              >
                {/* Left active vermilion notch */}
                <span
                  aria-hidden="true"
                  className={`absolute top-4 bottom-4 left-0 w-1 rounded-r-full transition-opacity ${
                    isActive ? "bg-[#FF4F17] opacity-100" : "opacity-0"
                  }`}
                />

                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition ${
                    isActive
                      ? "bg-[#FF4F17] text-white"
                      : "border border-[#E4E0D8] bg-white text-[#5C5A55]"
                  }`}
                >
                  {step.number}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-base font-bold text-[#141413] sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C5A55]">
                    {step.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Mechanical Preview Board */}
        <div className="cb-paper-card flex flex-col justify-between rounded-[1.75rem] p-6 sm:p-8 lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="flex h-full flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D8] bg-[#FAF9F6] px-3 py-1 font-mono text-xs font-semibold text-[#5C5A55]">
                    {current.visualTag}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF9F6] border border-[#E4E0D8] text-[#FF4F17]">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                </div>

                <h3 className="font-editorial mt-5 text-3xl leading-tight text-[#141413] sm:text-4xl">
                  {current.visualHeadline}
                </h3>

                {/* Tactile Preview Illustration per Step */}
                <div className="mt-6 rounded-2xl border border-[#E4E0D8] bg-[#FAF9F6] p-4 sm:p-5">
                  {activeIndex === 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#5C5A55]">
                        <span className="font-mono font-semibold text-[#141413]">
                          homework_loop.cpp
                        </span>
                        <span className="rounded-full bg-[#15803D]/10 px-2.5 py-0.5 font-semibold text-[#15803D]">
                          Ready to translate
                        </span>
                      </div>
                      <pre className="overflow-x-auto rounded-xl border border-[#E4E0D8] bg-[#FDFCFA] p-3.5 font-mono text-xs leading-relaxed text-[#141413]">
{`for (int i = 0; i < total; i++) {
    sum += prices[i];
}`}
                      </pre>
                    </div>
                  )}

                  {activeIndex === 1 && (
                    <div className="space-y-3">
                      <p className="text-xs font-semibold tracking-wide text-[#5C5A55] uppercase">
                        Choose your reading style
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { label: "Plain English", active: true },
                          { label: "Step-by-Step", active: false },
                          { label: "Quick Summary", active: false },
                        ].map((pill) => (
                          <span
                            key={pill.label}
                            className={`rounded-full border px-3.5 py-2 text-xs font-semibold ${
                              pill.active
                                ? "border-[#FF4F17] bg-[#FF4F17] text-white"
                                : "border-[#E4E0D8] bg-white text-[#5C5A55]"
                            }`}
                          >
                            {pill.label}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-[#5C5A55]">
                        Active: <strong className="text-[#141413]">Reading Level: Beginner</strong> — everyday words, zero textbook stiffness.
                      </p>
                    </div>
                  )}

                  {activeIndex === 2 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#141413]">
                          Plain-English Summary
                        </span>
                        <span className="rounded-full bg-[#1D4ED8]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                          ~20 sec read
                        </span>
                      </div>
                      <p className="rounded-xl border border-[#E4E0D8] bg-white p-3.5 text-sm leading-relaxed text-[#272624]">
                        Walks through your list of prices from start to finish and adds each one into a running total.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <ul className="space-y-2.5 border-t border-[#ECE8DF] pt-5">
                {current.visualPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#272624]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#15803D]/12 text-[#15803D]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
