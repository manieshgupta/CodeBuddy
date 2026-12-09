import { useActionState, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  BookOpenText,
  ClipboardPaste,
  Code2,
  FileUp,
  Sparkles,
  Trash2,
} from "lucide-react";
import { explain } from "../../actions";
import CodeExplanation from "../CodeExplanation";
import Error from "../Error";
import {
  EXPLANATION_STYLES,
  SPLIT_SHEET_PRESETS,
  SUPPORTED_LANGUAGES,
} from "../../data/samples";

const EXT_TO_LANG = {
  js: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  ts: "javascript",
  py: "python",
  java: "java",
  cpp: "cpp",
  cc: "cpp",
  cxx: "cpp",
  c: "cpp",
  h: "cpp",
};

const CTA_LABEL_BY_STYLE = {
  "plain-english": "Translate into Plain English",
  "step-by-step": "Create Step-by-Step Guide",
  "quick-summary": "Write Quick Summary",
};

const CodeExplainForm = ({
  externalSample,
  restoredItem,
  onSaveHistory,
  onNotify,
}) => {
  const location = useLocation();
  const initialLang = location.state?.sampleLanguage || "python";
  const initialCode = location.state?.sampleCode || "";

  const [language, setLanguage] = useState(initialLang);
  const [style, setStyle] = useState("plain-english");
  const [code, setCode] = useState(initialCode);
  const [activeResult, setActiveResult] = useState(null);

  const formRef = useRef(null);
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);
  const gutterRef = useRef(null);
  const outputRef = useRef(null);
  const lastSavedTimestampRef = useRef(null);

  const [formState, formAction, isPending] = useActionState(explain, null);

  // Sync navigation state from landing page
  useEffect(() => {
    if (location.state?.sampleLanguage) {
      setLanguage(location.state.sampleLanguage);
    }
    if (location.state?.sampleCode) {
      setCode(location.state.sampleCode);
      setActiveResult(null);
    }
  }, [location.state]);

  // Sync example selected from Top App Bar dropdown
  useEffect(() => {
    if (!externalSample) return;
    setLanguage(externalSample.language);
    setCode(externalSample.code);
    setActiveResult(null);
  }, [externalSample]);

  // Sync item restored from History Drawer
  useEffect(() => {
    if (!restoredItem) return;
    setLanguage(restoredItem.language);
    setCode(restoredItem.code);
    setStyle(restoredItem.style || "plain-english");
    setActiveResult({
      success: true,
      explanation: restoredItem.explanation,
      language: restoredItem.language,
      style: restoredItem.style || "plain-english",
    });
  }, [restoredItem]);

  // Capture fresh API response, save to history, and gently scroll on mobile
  useEffect(() => {
    if (!formState?.timestamp) return;
    if (formState.timestamp === lastSavedTimestampRef.current) return;
    lastSavedTimestampRef.current = formState.timestamp;

    if (formState.success && formState.data?.explanation) {
      const result = {
        success: true,
        explanation: formState.data.explanation,
        language: formState.data.language || formState.language,
        style: formState.style || "plain-english",
      };
      setActiveResult(result);
      onSaveHistory?.({
        id: `${formState.timestamp}`,
        code: formState.code,
        language: result.language,
        style: result.style,
        explanation: result.explanation,
        timestamp: formState.timestamp,
      });

      if (window.innerWidth < 768) {
        setTimeout(() => {
          outputRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 120);
      }
    } else if (formState.success === false) {
      setActiveResult({
        success: false,
        error: formState.error,
      });
    }
  }, [formState, onSaveHistory]);

  const activeLanguageMeta =
    SUPPORTED_LANGUAGES.find((item) => item.id === language) ||
    SUPPORTED_LANGUAGES[0];

  const activeStyleMeta =
    EXPLANATION_STYLES.find((item) => item.id === style) ||
    EXPLANATION_STYLES[0];

  const lines = code.length > 0 ? code.split("\n") : [""];
  const lineCount = Math.max(lines.length, 8);

  const handleEditorScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setCode(text);
        onNotify?.("Pasted code from clipboard");
      }
    } catch {
      onNotify?.("Press Ctrl+V (or Cmd+V) inside the code box to paste", "info");
    }
  };

  const handleUploadFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext && EXT_TO_LANG[ext]) {
      setLanguage(EXT_TO_LANG[ext]);
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCode(reader.result);
        setActiveResult(null);
        onNotify?.(`Loaded ${file.name}`);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleQuickSample = (sampleLang, sampleCode, title) => {
    setLanguage(sampleLang);
    setCode(sampleCode);
    setActiveResult(null);
    onNotify?.(`Loaded "${title}" — ready to translate`);
  };

  const handleClear = () => {
    setCode("");
    setActiveResult(null);
  };

  const handleKeyDown = (e) => {
    if (
      (e.metaKey || e.ctrlKey) &&
      e.key === "Enter" &&
      code.trim() &&
      !isPending
    ) {
      e.preventDefault();
      formRef.current?.requestSubmit();
    }
  };

  const emptyStateSamples = [
    {
      title: SPLIT_SHEET_PRESETS[0].tabLabel,
      lang: SPLIT_SHEET_PRESETS[0].language,
      langLabel: "Python",
      code: SPLIT_SHEET_PRESETS[0].pairs.map((p) => p.code).join("\n"),
    },
    {
      title: SPLIT_SHEET_PRESETS[1].tabLabel,
      lang: SPLIT_SHEET_PRESETS[1].language,
      langLabel: "JavaScript",
      code: SPLIT_SHEET_PRESETS[1].pairs.map((p) => p.code).join("\n"),
    },
    {
      title: SUPPORTED_LANGUAGES[2].sampleTitle,
      lang: SUPPORTED_LANGUAGES[2].id,
      langLabel: "C++",
      code: SUPPORTED_LANGUAGES[2].code,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Workspace Editorial Header & Reading-Style Bar */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/20 bg-[#15803D]/8 px-3 py-1 text-xs font-semibold text-[#15803D]">
            {activeStyleMeta.badge}
          </span>
          <h1 className="font-editorial mt-2.5 text-3xl leading-[1.08] text-[#141413] sm:text-4xl">
            Paste your snippet. Read it in{" "}
            <span className="italic text-[#FF4F17]">plain English.</span>
          </h1>
        </div>

        {/* Explanation Depth / Style Selector Pills */}
        <div
          role="radiogroup"
          aria-label="Explanation reading style"
          className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#E4E0D8] bg-white p-1.5 shadow-xs"
        >
          {EXPLANATION_STYLES.map((option) => {
            const selected = style === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setStyle(option.id)}
                className={`min-h-[44px] cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  selected
                    ? "bg-[#FF4F17] text-white shadow-[0_8px_18px_-8px_rgba(255,79,23,0.6)]"
                    : "text-[#5C5A55] hover:bg-[#FAF9F6] hover:text-[#141413]"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tactile Split-Pane Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT PANE: Warm-Paper Code Editor */}
        <section className="cb-paper-card flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] lg:col-span-6">
          <form ref={formRef} action={formAction} className="flex flex-col">
            {/* Hidden field so native formAction sends selected reading style */}
            <input type="hidden" name="style" value={style} />

            {/* Top Editor Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#E4E0D8] bg-white text-[#141413]">
                  <Code2 className="h-4 w-4" />
                </span>
                <span className="font-display text-sm font-bold text-[#141413]">
                  Your Code
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${activeLanguageMeta.pill}`}
                >
                  {activeLanguageMeta.label}
                </span>
              </div>

              {/* Paste & Upload Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePasteClipboard}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E4E0D8] bg-white px-3 text-xs font-semibold text-[#5C5A55] transition hover:border-[#D5CFC4] hover:text-[#141413]"
                >
                  <ClipboardPaste className="h-3.5 w-3.5" />
                  <span>Paste</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E4E0D8] bg-white px-3 text-xs font-semibold text-[#5C5A55] transition hover:border-[#D5CFC4] hover:text-[#141413]"
                >
                  <FileUp className="h-3.5 w-3.5" />
                  <span>Upload</span>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".js,.jsx,.ts,.py,.java,.cpp,.cc,.c,.h,.txt"
                  onChange={handleUploadFile}
                  className="hidden"
                />
              </div>
            </div>

            {/* Language Strip + Accessible Native Select */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE8DF] bg-white px-4 py-2.5 sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const isSelected = language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setLanguage(lang.id)}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition ${
                        isSelected
                          ? "border-[#141413] bg-[#141413] text-white"
                          : "border-[#E4E0D8] bg-[#FAF9F6] text-[#5C5A55] hover:border-[#D5CFC4] hover:text-[#141413]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? "bg-[#FF4F17]" : lang.dot
                        }`}
                      />
                      {lang.label}
                    </button>
                  );
                })}
              </div>

              <label htmlFor="language-select" className="sr-only">
                Language
              </label>
              <select
                id="language-select"
                name="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="sr-only"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </div>

            {/* Warm-Paper Code Editor Surface with Synchronized Line Numbers */}
            <div className="relative flex bg-[#FDFCFA]">
              {/* Line Number Gutter */}
              <div
                ref={gutterRef}
                aria-hidden="true"
                className="max-h-[380px] w-12 shrink-0 select-none overflow-hidden border-r border-[#EFECE4] bg-[#FAF8F3] py-4 pr-3 text-right font-mono text-xs leading-[1.7] text-[#A29D94]"
              >
                {Array.from({ length: lineCount }, (_, idx) => (
                  <div key={idx}>{String(idx + 1).padStart(2, "0")}</div>
                ))}
              </div>

              {/* Editable Code Canvas */}
              <label htmlFor="code-input" className="sr-only">
                Your Code
              </label>
              <textarea
                ref={textareaRef}
                id="code-input"
                name="code"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onScroll={handleEditorScroll}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                placeholder={`Paste your ${activeLanguageMeta.label} code here...`}
                className="min-h-[270px] max-h-[380px] w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-[1.7] text-[#141413] placeholder:text-[#9A958C] focus:outline-none sm:min-h-[330px] sm:text-sm"
              />
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-3 text-xs font-medium text-[#5C5A55]">
                <span className="font-mono">
                  {lines.length} {lines.length === 1 ? "line" : "lines"}
                </span>
                {code.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 px-2 text-xs font-semibold text-[#5C5A55] transition hover:text-[#FF4F17]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
              </div>

              <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
                {activeResult?.success && (
                  <button
                    type="button"
                    onClick={() =>
                      outputRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      })
                    }
                    className="cb-btn-paper w-full shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs sm:w-auto lg:hidden"
                  >
                    <span>Jump to Explanation</span>
                    <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                  </button>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="cb-btn-vermilion w-full shrink-0 cursor-pointer whitespace-nowrap rounded-full px-6 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>
                    {isPending
                      ? "Translating..."
                      : CTA_LABEL_BY_STYLE[style] ||
                        "Translate into Plain English"}
                  </span>
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* RIGHT PANE: Pure-White Editorial Reading Sheet */}
        <section
          ref={outputRef}
          className="cb-paper-card flex min-h-[380px] min-w-0 scroll-mt-20 flex-col rounded-[1.5rem] p-5 sm:min-h-[492px] sm:p-7 lg:col-span-6"
        >
          {isPending ? (
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#1D4ED8]/10 px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                    Translating {activeLanguageMeta.label}
                  </span>
                  <span className="font-mono text-xs text-[#8A867E]">
                    {activeStyleMeta.label}
                  </span>
                </div>

                <h2 className="font-editorial mt-4 text-3xl text-[#141413]">
                  Reading your code carefully...
                </h2>
                <p className="mt-1.5 text-sm text-[#5C5A55]">
                  Turning each section into calm, everyday language.
                </p>

                {/* Tactile Gliding Progress Rail (No Generic Spinner) */}
                <div className="mt-6 h-2 w-full overflow-hidden rounded-full bg-[#EFECE4]">
                  <div className="cb-progress-bar h-full w-2/5 rounded-full bg-gradient-to-r from-[#FF4F17] via-[#FF7A45] to-[#1D4ED8]" />
                </div>

                {/* Calm 3-Step Editorial Progress Checklist */}
                <div className="mt-6 space-y-2.5">
                  {[
                    "Scanning the structure and variables",
                    "Translating logic into plain English",
                    "Typesetting your reading sheet",
                  ].map((stepLabel, idx) => (
                    <motion.div
                      key={stepLabel}
                      initial={{ opacity: 0.45 }}
                      animate={{ opacity: [0.55, 1, 0.55] }}
                      transition={{
                        duration: 1.8,
                        delay: idx * 0.35,
                        repeat: Infinity,
                      }}
                      className="flex items-center gap-3 rounded-xl border border-[#ECE8DF] bg-[#FAF9F6] px-4 py-3 text-sm text-[#272624]"
                    >
                      <span className="font-mono text-xs font-bold text-[#1D4ED8]">
                        0{idx + 1}
                      </span>
                      <span>{stepLabel}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#8A867E]">
                Tip: Next time you can press{" "}
                <kbd className="rounded border border-[#E4E0D8] bg-[#FAF9F6] px-1.5 py-0.5 font-mono text-[11px] text-[#141413]">
                  Ctrl + Enter
                </kbd>{" "}
                inside the code editor to translate right away.
              </p>
            </div>
          ) : activeResult?.success ? (
            <CodeExplanation
              explanation={activeResult.explanation}
              language={activeResult.language}
              style={activeResult.style}
              onNotify={onNotify}
            />
          ) : activeResult?.success === false ? (
            <div className="flex flex-1 flex-col justify-center gap-4">
              <Error error={activeResult.error} />
              <p className="text-xs leading-relaxed text-[#5C5A55]">
                Check your connection and click{" "}
                <strong className="text-[#141413]">
                  {CTA_LABEL_BY_STYLE[style]}
                </strong>{" "}
                again. Your snippet is still safely in the editor.
              </p>
            </div>
          ) : (
            /* Welcoming Empty State with 1-Click Samples */
            <div className="flex flex-1 flex-col justify-between gap-6">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E4E0D8] bg-[#FAF9F6] text-[#FF4F17]">
                  <BookOpenText className="h-5.5 w-5.5" />
                </div>

                <h2 className="font-editorial mt-5 text-3xl leading-tight text-[#141413]">
                  Your plain-English reading sheet appears here.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">
                  Paste any code on the left and press{" "}
                  <strong className="text-[#141413]">
                    {CTA_LABEL_BY_STYLE[style]}
                  </strong>
                  . Don&apos;t have a snippet handy? Try one of these everyday
                  examples in one click:
                </p>

                <div className="mt-6 space-y-2.5">
                  {emptyStateSamples.map((sample) => (
                    <button
                      key={sample.title}
                      type="button"
                      onClick={() =>
                        handleQuickSample(
                          sample.lang,
                          sample.code,
                          sample.title
                        )
                      }
                      className="group flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E4E0D8] bg-[#FAF9F6] px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-[#FF4F17]/40 hover:bg-white hover:shadow-[0_12px_24px_-14px_rgba(20,20,19,0.14)]"
                    >
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-[#141413] group-hover:text-[#FF4F17]">
                          {sample.title}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[11.5px] text-[#5C5A55]">
                          {sample.code.split("\n")[0]}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#E4E0D8] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#5C5A55]">
                        {sample.langLabel}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE8DF] pt-4 text-xs text-[#8A867E]">
                <span>{activeStyleMeta.helper}</span>
                <span>
                  Shortcut:{" "}
                  <kbd className="rounded border border-[#E4E0D8] bg-[#FAF9F6] px-1.5 py-0.5 font-mono text-[11px] text-[#141413]">
                    Ctrl + Enter
                  </kbd>
                </span>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default CodeExplainForm;
