import { useActionState, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  BookOpen,
  Code2,
  Loader2,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import { explain } from "../../actions";
import CodeExplanation from "../CodeExplanation";
import Error from "../Error";
import { SUPPORTED_LANGUAGES } from "../../data/samples";

const CodeExplainForm = () => {
  const location = useLocation();
  const initialLang = location.state?.sampleLanguage || "cpp";
  const initialCode = location.state?.sampleCode || "";

  const [language, setLanguage] = useState(initialLang);
  const [code, setCode] = useState(initialCode);
  const formRef = useRef(null);

  const [formState, formAction, isPending] = useActionState(explain, null);

  // If navigated with a new sample from the landing page, load it cleanly
  useEffect(() => {
    if (location.state?.sampleLanguage) {
      setLanguage(location.state.sampleLanguage);
    }
    if (location.state?.sampleCode) {
      setCode(location.state.sampleCode);
    }
  }, [location.state]);

  const activeLanguageMeta =
    SUPPORTED_LANGUAGES.find((item) => item.id === language) ||
    SUPPORTED_LANGUAGES[2];

  const lineCount = code ? code.split("\n").length : 1;

  const handleLoadSample = () => {
    const sample =
      SUPPORTED_LANGUAGES.find((item) => item.id === language) ||
      SUPPORTED_LANGUAGES[0];
    setCode(sample.code);
  };

  const handleClear = () => {
    setCode("");
  };

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && code.trim() && !isPending) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Compact Workspace Intro */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Paste code, get{" "}
            <span className="cb-gradient-text">plain-English clarity</span>
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Choose a language, drop in any snippet, and get a short step-by-step
            walkthrough.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLoadSample}
          className="cb-btn-secondary w-fit cursor-pointer rounded-xl px-3.5 py-2 text-xs sm:text-sm"
        >
          <Wand2 className="h-3.5 w-3.5 text-indigo-300" />
          Try a {activeLanguageMeta.label} example
        </button>
      </div>

      {/* Main Responsive Split Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Panel: Code Editor Canvas */}
        <section className="cb-glass-card flex min-w-0 flex-col overflow-hidden rounded-3xl lg:col-span-6">
          <form ref={formRef} action={formAction} className="flex flex-col">
            {/* Top Editor Chrome Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0D101B]/80 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
                <span className="ml-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <Code2 className="h-3.5 w-3.5 text-indigo-300" />
                  Your Code
                </span>
              </div>

              {/* Accessible Language Select (synced with pills) */}
              <div className="flex items-center gap-2">
                <label htmlFor="language-select" className="sr-only">
                  Language
                </label>
                <select
                  id="language-select"
                  name="language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="cursor-pointer rounded-lg border border-white/12 bg-[#141829] px-2.5 py-1.5 text-xs font-semibold text-slate-100 focus:border-indigo-400/60 focus:outline-none"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>
            </div>

            {/* Quick Language Pills */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] bg-[#090B13]/70 px-4 py-2.5 sm:px-5">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const isSelected = language === lang.id;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setLanguage(lang.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      isSelected
                        ? lang.badge
                        : "border-transparent bg-white/[0.03] text-slate-400 hover:bg-white/[0.07] hover:text-slate-200"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${lang.dot}`} />
                    {lang.label}
                  </button>
                );
              })}
            </div>

            {/* Code Input Textarea */}
            <div className="relative bg-[#070910]">
              <label htmlFor="code-input" className="sr-only">
                Your Code
              </label>
              <textarea
                id="code-input"
                name="code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                placeholder={`Paste your ${activeLanguageMeta.label} code here...`}
                className="min-h-[260px] w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-relaxed text-slate-100 placeholder:text-slate-500 focus:outline-none sm:min-h-[320px] sm:p-5 sm:text-sm"
              />
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0D101B]/80 px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>
                  {lineCount} {lineCount === 1 ? "line" : "lines"}
                </span>
                {code.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex cursor-pointer items-center gap-1 text-slate-400 transition hover:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="cb-btn-primary w-full cursor-pointer rounded-xl px-5 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Explaining...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Explain Code</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Right Panel: Explanation Output Canvas */}
        <section className="cb-glass-card flex min-h-[340px] min-w-0 flex-col rounded-3xl p-5 sm:min-h-[456px] sm:p-6 lg:col-span-6">
          {isPending ? (
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    Reading your {activeLanguageMeta.label} code...
                  </p>
                  <p className="text-xs text-slate-400">
                    Writing a simple step-by-step walkthrough
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="h-4 w-11/12 animate-pulse rounded-lg bg-white/10" />
                <div className="h-4 w-9/12 animate-pulse rounded-lg bg-white/10" />
                <div className="mt-6 space-y-2.5">
                  <div className="h-14 w-full animate-pulse rounded-xl bg-white/[0.06]" />
                  <div className="h-14 w-full animate-pulse rounded-xl bg-white/[0.06]" />
                  <div className="h-14 w-5/6 animate-pulse rounded-xl bg-white/[0.06]" />
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Almost ready—keeping it clear and concise.
              </p>
            </div>
          ) : formState?.success ? (
            <CodeExplanation
              explanation={formState?.data?.explanation}
              language={formState?.data?.language || formState?.language}
            />
          ) : formState?.success === false ? (
            <div className="flex flex-1 flex-col justify-center gap-4">
              <Error error={formState?.error} />
              <p className="text-xs text-slate-400">
                Tip: Check your connection or try clicking{" "}
                <strong className="text-slate-200">Explain Code</strong> again.
              </p>
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-2 py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-indigo-400/25 bg-indigo-500/12 text-indigo-300 shadow-[0_0_32px_-8px_rgba(99,102,241,0.7)]">
                <BookOpen className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-lg font-bold text-white">
                Your explanation will appear here
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                Paste any snippet on the left and press{" "}
                <span className="font-semibold text-indigo-300">
                  Explain Code
                </span>{" "}
                (or hit{" "}
                <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
                  Ctrl + Enter
                </kbd>
                ).
              </p>

              <div className="mt-6 grid w-full max-w-sm grid-cols-1 gap-2 text-left text-xs text-slate-400 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <p className="font-semibold text-slate-200">Short &amp; clear</p>
                  <p className="mt-0.5">
                    Starts with a quick summary, then numbered steps.
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <p className="font-semibold text-slate-200">One-click copy</p>
                  <p className="mt-0.5">
                    Save any walkthrough straight into your notes.
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default CodeExplainForm;
