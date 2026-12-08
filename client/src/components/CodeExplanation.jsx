import { useState, useRef, useEffect } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Check, Copy, Sparkles } from "lucide-react";

const CodeExplanation = ({ explanation, language }) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(explanation);
      setCopied(true);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const wordCount = explanation
    ? explanation.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const readSeconds = Math.max(10, Math.round((wordCount / 220) * 60));

  return (
    <div className="flex h-full flex-col">
      {/* Output Panel Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-400 text-white shadow-sm">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-white sm:text-base">
              Plain-English Explanation
            </h2>
            <p className="text-[11px] text-slate-400">
              {language ? `${language.toUpperCase()} • ` : ""}~{readSeconds}s
              read
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? "Copied" : "Copy explanation to clipboard"}
          title={copied ? "Copied!" : "Copy explanation"}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
            copied
              ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
              : "border-white/10 bg-white/[0.04] text-slate-200 hover:border-white/20 hover:bg-white/[0.08]"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Rendered Markdown Body */}
      <div className="cb-markdown mt-5 flex-1 overflow-x-auto">
        <Markdown remarkPlugins={[remarkGfm]}>{explanation}</Markdown>
      </div>
    </div>
  );
};

export default CodeExplanation;
