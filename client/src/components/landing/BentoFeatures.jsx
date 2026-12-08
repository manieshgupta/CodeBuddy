import { useState } from "react";
import { Check, Clock, Code2, Copy, Sparkles, Zap } from "lucide-react";
import TiltCard from "./TiltCard";
import { SUPPORTED_LANGUAGES } from "../../data/samples";

const BentoFeatures = () => {
  const [previewMode, setPreviewMode] = useState("plain");
  const [selectedLang, setSelectedLang] = useState(SUPPORTED_LANGUAGES[0]);
  const [demoCopied, setDemoCopied] = useState(false);

  const handleDemoCopy = () => {
    setDemoCopied(true);
    setTimeout(() => setDemoCopied(false), 1800);
  };

  return (
    <section
      id="features"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Built for Human Clarity
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
          Everything you need to actually{" "}
          <span className="cb-gradient-text">understand code</span>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          No confusing walls of jargon. Just calm, readable breakdowns designed
          to help ideas click faster.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
        {/* Card 1: Wide Interactive Before/After */}
        <TiltCard className="p-6 sm:p-7 md:col-span-2 lg:col-span-4">
          <div className="flex h-full flex-col justify-between gap-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-md">
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/15 text-indigo-300">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Plain-English step-by-step walkthroughs
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Every explanation starts with a friendly one-line summary,
                  followed by clean numbered steps so nothing feels overwhelming.
                </p>
              </div>

              {/* Interactive Switch */}
              <div className="inline-flex rounded-xl border border-white/10 bg-[#080A12] p-1">
                <button
                  type="button"
                  onClick={() => setPreviewMode("code")}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    previewMode === "code"
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Original Code
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("plain")}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    previewMode === "plain"
                      ? "bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-400/40"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  Plain English
                </button>
              </div>
            </div>

            {/* Interactive Preview Window */}
            <div className="rounded-xl border border-white/[0.08] bg-[#080A12]/90 p-4">
              {previewMode === "code" ? (
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
{`const total = cart.reduce((sum, item) => sum + item.price, 0);
const discounted = total > 50 ? total * 0.9 : total;`}
                </pre>
              ) : (
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <p className="font-medium text-indigo-200">
                    Adds up every item in a shopping cart and applies a 10%
                    discount on orders over $50.
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-slate-300">
                      <span className="font-semibold text-indigo-300">1.</span>{" "}
                      Totals up the price of each item one by one.
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-slate-300">
                      <span className="font-semibold text-sky-300">2.</span>{" "}
                      Takes 10% off automatically if the total beats $50.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TiltCard>

        {/* Card 2: 4 Popular Languages */}
        <TiltCard className="p-6 sm:p-7 md:col-span-1 lg:col-span-2">
          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/15 text-sky-300">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Adapts to what you&apos;re learning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Switch cleanly between four of the world&apos;s most taught
                languages in one workspace.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const active = selectedLang.id === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setSelectedLang(lang)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? lang.badge
                          : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${lang.dot}`} />
                      {lang.label}
                    </button>
                  );
                })}
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#080A12]/80 px-3.5 py-2.5 text-xs text-slate-300">
                <span className="font-semibold text-white">
                  {selectedLang.label}:
                </span>{" "}
                {selectedLang.steps[0].body}
              </div>
            </div>
          </div>
        </TiltCard>

        {/* Card 3: Bite-sized Reading */}
        <TiltCard className="p-6 sm:p-7 md:col-span-1 lg:col-span-2">
          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Short, focused answers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Every explanation stays concise and to the point—no endless
                essays to scroll through.
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#080A12]/85 p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Average reading time</span>
                <span className="font-semibold text-violet-300">~25 sec</span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-400" />
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                Only the key ideas you need, finished cleanly every time.
              </p>
            </div>
          </div>
        </TiltCard>

        {/* Card 4: One-Click Copy */}
        <TiltCard className="p-6 sm:p-7 md:col-span-1 lg:col-span-2">
          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/15 text-emerald-300">
                <Copy className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Save or share in one tap
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Copy any formatted explanation straight to your clipboard for
                notes, docs, or team chats.
              </p>
            </div>

            <button
              type="button"
              onClick={handleDemoCopy}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#080A12]/90 px-4 py-3 text-left transition hover:border-emerald-400/35 hover:bg-white/[0.04]"
            >
              <div>
                <p className="text-xs font-semibold text-white">
                  {demoCopied ? "Copied to clipboard!" : "Try one-click copy"}
                </p>
                <p className="text-[11px] text-slate-400">
                  {demoCopied
                    ? "Ready to paste into your notes"
                    : "Click to see how instant it feels"}
                </p>
              </div>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                  demoCopied
                    ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-300"
                    : "border-white/10 bg-white/5 text-slate-300"
                }`}
              >
                {demoCopied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </span>
            </button>
          </div>
        </TiltCard>

        {/* Card 5: Zero Setup Instant Workspace */}
        <TiltCard className="p-6 sm:p-7 md:col-span-1 lg:col-span-2">
          <div className="flex h-full flex-col justify-between gap-5">
            <div>
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/15 text-amber-300">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white">
                Zero setup, start immediately
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Open the workspace, paste your snippet, and click explain—no
                installs, no forms, no clutter.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {["No sign-up wall", "Distraction-free", "Mobile friendly"].map(
                (pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    <Check className="h-3 w-3 text-indigo-400" />
                    {pill}
                  </span>
                )
              )}
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
};

export default BentoFeatures;
