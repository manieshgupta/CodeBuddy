import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles, Check } from "lucide-react";
import AmbientBackdrop from "../components/shared/AmbientBackdrop";
import BrandMark from "../components/shared/BrandMark";
import LandingNavbar from "../components/landing/LandingNavbar";
import Hero3DScene from "../components/landing/Hero3DScene";
import BentoFeatures from "../components/landing/BentoFeatures";
import HowItWorks from "../components/landing/HowItWorks";
import UseCaseSwitcher from "../components/landing/UseCaseSwitcher";
import { SUPPORTED_LANGUAGES } from "../data/samples";

const LandingPage = () => {
  return (
    <div className="cb-page-shell flex flex-col">
      <AmbientBackdrop variant="landing" />
      <LandingNavbar />

      <main className="relative z-10 flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-start lg:col-span-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/12 px-3.5 py-1.5 text-xs font-semibold text-indigo-200 shadow-[0_0_24px_-6px_rgba(99,102,241,0.7)]">
                <Sparkles className="h-3.5 w-3.5 text-sky-300" />
                Instant plain-English code explanations
              </span>

              <h1 className="mt-6 text-[clamp(2.25rem,5.2vw,3.85rem)] leading-[1.06] font-extrabold tracking-tight text-white">
                Understand any code in{" "}
                <span className="cb-gradient-text">plain English.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
                Paste confusing code from a class, tutorial, or project and get
                a clear, step-by-step explanation in seconds. No sign-up, no
                setup, and zero guesswork.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  to="/explainer"
                  className="cb-btn-primary w-full rounded-xl px-6 py-3.5 text-sm sm:w-auto sm:text-base"
                >
                  Explain Your Code Free
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
                <a
                  href="#how-it-works"
                  className="cb-btn-secondary w-full rounded-xl px-6 py-3.5 text-sm sm:w-auto sm:text-base"
                >
                  <Play className="h-4 w-4 text-indigo-300" />
                  See How It Works
                </a>
              </div>

              {/* Human-Friendly Highlights */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-400 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400" />
                  Free to use right now
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400" />
                  No account needed
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-emerald-400" />
                  Beginner friendly
                </span>
              </div>
            </motion.div>

            {/* Interactive 3D Hero Showcase Column */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="w-full lg:col-span-6"
            >
              <Hero3DScene />
            </motion.div>
          </div>

          {/* Supported Languages Trust Strip */}
          <div className="mt-16 border-t border-white/[0.08] pt-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Ready for the languages people learn &amp; build with most
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <span
                    key={lang.id}
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 text-xs font-semibold text-slate-200"
                  >
                    <span className={`h-2 w-2 rounded-full ${lang.dot}`} />
                    {lang.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bento Features */}
        <BentoFeatures />

        {/* 3-Step Flow */}
        <HowItWorks />

        {/* Use-Case Switcher */}
        <UseCaseSwitcher />

        {/* High-Impact Final CTA Banner */}
        <section className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 lg:px-8 lg:pb-28">
          <div className="relative overflow-hidden rounded-3xl border border-indigo-400/25 bg-gradient-to-br from-[#151A31] via-[#101324] to-[#0B0D17] px-6 py-14 text-center shadow-[0_30px_90px_-30px_rgba(99,102,241,0.5)] sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[min(600px,100%)] -translate-x-1/2 rounded-full bg-indigo-500/25 blur-[90px]"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Stop staring at confusing code.
              </h2>
              <p className="mt-4 text-base text-slate-300 sm:text-lg">
                Open CodeBuddy, paste any snippet, and get a calm, plain-English
                walkthrough in seconds.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/explainer"
                  className="cb-btn-primary w-full rounded-xl px-7 py-3.5 text-sm sm:w-auto sm:text-base"
                >
                  Launch CodeBuddy Explainer
                  <ArrowRight className="h-4.5 w-4.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimalist Footer */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#07080D]/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <BrandMark to="/" size="sm" />
            <span className="text-xs text-slate-500">
              Clear, friendly explanations for everyday code.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-400">
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#how-it-works" className="transition hover:text-white">
              How It Works
            </a>
            <a href="#who-its-for" className="transition hover:text-white">
              Who It&apos;s For
            </a>
            <Link
              to="/explainer"
              className="font-semibold text-indigo-300 transition hover:text-indigo-200"
            >
              Open Explainer
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
