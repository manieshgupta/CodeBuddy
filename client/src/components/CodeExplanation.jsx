import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { BookOpenCheck, Check, Copy, Download } from "lucide-react";
import { EXPLANATION_STYLES } from "../data/samples";

const CodeExplanation = ({
  explanation,
  language,
  style = "plain-english",
  onNotify,
}) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const styleMeta =
    EXPLANATION_STYLES.find((s) => s.id === style) || EXPLANATION_STYLES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(explanation);
      setCopied(true);
      onNotify?.("Explanation copied to clipboard");
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleExport = () => {
    try {
      const langLabel = language === "cpp" ? "C++" : language || "Code";
      const content = `# CodeBuddy — ${styleMeta.resultTitle} (${langLabel})\n\n${explanation}\n`;
      const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `codebuddy-explanation-${(language || "snippet").toLowerCase()}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      onNotify?.("Downloaded Markdown reading sheet");
    } catch (err) {
      console.error("Failed to export:", err);
    }
  };

  const wordCount = explanation
    ? explanation.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const readSeconds = Math.max(12, Math.round((wordCount / 210) * 60));
  const displayLang =
    language === "cpp" ? "C++" : language ? language.toUpperCase() : "CODE";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex h-full flex-col"
    >
      {/* Editorial Reading Sheet Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D8] pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#15803D]/20 bg-[#15803D]/10 text-[#15803D]">
            <BookOpenCheck className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-base font-bold text-[#141413]">
              {styleMeta.resultTitle}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[#1D4ED8]/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#1D4ED8]">
                {displayLang}
              </span>
              <span className="rounded-full bg-[#15803D]/10 px-2 py-0.5 text-[10.5px] font-semibold text-[#15803D]">
                {styleMeta.badge}
              </span>
              <span className="text-[11px] font-medium text-[#8A867E]">
                • ~{readSeconds}s read
              </span>
            </div>
          </div>
        </div>

        {/* Copy & Export Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Copied" : "Copy explanation to clipboard"}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              copied
                ? "border-[#15803D]/35 bg-[#15803D]/10 text-[#15803D]"
                : "border-[#E4E0D8] bg-[#FAF9F6] text-[#141413] hover:border-[#D5CFC4] hover:bg-[#F2EFE9]"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-[#5C5A55]" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleExport}
            aria-label="Export explanation as Markdown"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-2 text-xs font-semibold text-[#141413] transition hover:border-[#D5CFC4] hover:bg-[#FAF9F6]"
          >
            <Download className="h-3.5 w-3.5 text-[#5C5A55]" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Typeset Book-Like Markdown Body */}
      <div className="cb-editorial-prose mt-5 flex-1 overflow-x-auto">
        <Markdown remarkPlugins={[remarkGfm]}>{explanation}</Markdown>
      </div>
    </motion.div>
  );
};

export default CodeExplanation;
