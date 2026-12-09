import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import BrandMark from "../components/shared/BrandMark";
import LandingNavbar from "../components/landing/LandingNavbar";
import Hero3DScene from "../components/landing/Hero3DScene";
import SplitSheetTranslator from "../components/landing/SplitSheetTranslator";
import HowItWorks from "../components/landing/HowItWorks";
import AudienceIndex from "../components/landing/AudienceIndex";
import { SUPPORTED_LANGUAGES } from "../data/samples";

const LandingPage = () => {
  return (
    <div className="cb-page-shell flex flex-col">
      {/* Subtle Architectural Grid Wash Behind Hero */}
      <div
        aria-hidden="true"
        className="cb-editorial-grid pointer-events-none absolute inset-x-0 top-0 z-0 h-[760px] opacity-55 [mask-image:linear-gradient(to_bottom,#000_45%,transparent_100%)]"
      />

      <LandingNavbar />

      <main className="relative z-10 flex-1">
        {/* Centered Editorial Hero */}
        <section className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-4 py-1.5 text-xs font-semibold text-[#5C5A55] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#FF4F17]" />
              Plain-English Code Translator • Free to Use
            </span>

            <h1 className="font-editorial mt-6 text-[clamp(2.75rem,6.8vw,4.85rem)] leading-[1.02] text-[#141413]">
              Read unfamiliar code like{" "}
              <span className="italic text-[#FF4F17]">plain English.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5C5A55] sm:text-lg">
              Paste any confusing snippet from class, a tutorial, or a teammate
              and get a calm, readable breakdown in seconds. Built so anyone can
              follow what a piece of code actually does—no setup or account
              required.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/explainer"
                className="cb-btn-vermilion w-full rounded-full px-7 py-3 text-sm sm:w-auto sm:text-base"
              >
                <span>Open CodeBuddy</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
              <a
                href="#live-demo"
                className="cb-btn-paper w-full rounded-full px-6 py-3 text-sm sm:w-auto sm:text-base"
              >
                <span>Try the Live Demo</span>
                <ArrowDown className="h-4 w-4 text-[#5C5A55]" />
              </a>
            </div>

            {/* Quiet Reassurance Line */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#5C5A55] sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#15803D]" />
                No account wall
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#15803D]" />
                4 everyday languages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4 text-[#15803D]" />
                Ready in seconds
              </span>
            </div>
          </motion.div>

          {/* Interactive 3D Layered Acrylic & Paper Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="mt-12 sm:mt-14"
          >
            <Hero3DScene />
          </motion.div>

          {/* Supported Languages Index Strip */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-y border-[#E4E0D8] py-5 sm:flex-row">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#5C5A55] uppercase">
              Ready out of the box for
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {SUPPORTED_LANGUAGES.map((lang) => (
                <span
                  key={lang.id}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141413]"
                >
                  <span className={`h-2 w-2 rounded-full ${lang.dot}`} />
                  {lang.label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Split-Sheet Live Translator */}
        <SplitSheetTranslator />

        {/* Interactive 3-Step Mechanical Storyboard */}
        <HowItWorks />

        {/* Editorial 4-Column Audience Index */}
        <AudienceIndex />

        {/* Warm-Sand Closing Banner */}
        <section className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 lg:px-8 lg:pb-24">
          <div className="rounded-[2rem] border border-[#E4E0D8] bg-[#F2EFE9] px-6 py-14 text-center sm:px-12 sm:py-16">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#5C5A55] uppercase">
              Ready When You Are
            </span>
            <h2 className="font-editorial mx-auto mt-3 max-w-2xl text-4xl leading-[1.06] text-[#141413] sm:text-5xl">
              Stop guessing what that snippet does.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5C5A55]">
              Open the CodeBuddy workspace, paste any piece of code, and get a
              clear plain-English reading sheet in seconds.
            </p>
            <div className="mt-8 flex justify-center">
              <Link
                to="/explainer"
                className="cb-btn-vermilion rounded-full px-8 py-3.5 text-sm sm:text-base"
              >
                <span>Open CodeBuddy</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Single-Row Editorial Footer */}
      <footer className="relative z-10 border-t border-[#E4E0D8] bg-[#FAF9F6]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <BrandMark to="/" size="sm" />
            <span className="text-xs text-[#8A867E]">
              Plain-English explanations for everyday code.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-semibold text-[#5C5A55]">
            <a href="#live-demo" className="transition hover:text-[#141413]">
              Live Demo
            </a>
            <a href="#how-it-works" className="transition hover:text-[#141413]">
              How It Works
            </a>
            <a href="#who-its-for" className="transition hover:text-[#141413]">
              Who It&apos;s For
            </a>
            <Link
              to="/explainer"
              className="text-[#FF4F17] transition hover:underline"
            >
              Open Workspace →
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
