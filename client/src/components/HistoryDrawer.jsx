import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Clock, Trash2, X } from "lucide-react";

const formatTimestamp = (ts) => {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return "Recently";
  }
};

const HistoryDrawer = ({
  open,
  items,
  onClose,
  onSelect,
  onDelete,
  onClearAll,
}) => {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Recent Translations"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#141413]/25 backdrop-blur-[2px]"
          />

          {/* Slide-Over Warm White Sheet */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E4E0D8] bg-white shadow-[-20px_0_50px_-20px_rgba(20,20,19,0.2)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E4E0D8] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E0D8] bg-[#FAF9F6] text-[#FF4F17]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold text-[#141413]">
                    Saved History
                  </h2>
                  <p className="text-xs text-[#5C5A55]">
                    Stored privately in your browser
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close history"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E4E0D8] bg-[#FAF9F6] text-[#141413] transition hover:bg-[#F2EFE9]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center px-4 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E4E0D8] bg-[#FAF9F6] text-[#5C5A55]">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-[#141413]">
                    No saved translations yet
                  </h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-[#5C5A55]">
                    Every explanation you generate is saved here automatically
                    so you can revisit it anytime.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => {
                    const firstLine =
                      item.code.trim().split("\n")[0]?.slice(0, 60) ||
                      "Untitled snippet";
                    return (
                      <div
                        key={item.id}
                        className="group rounded-2xl border border-[#E4E0D8] bg-[#FAF9F6] p-3.5 transition hover:border-[#1D4ED8]/35 hover:bg-white"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onSelect(item);
                              onClose();
                            }}
                            className="min-w-0 flex-1 cursor-pointer text-left"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-md border border-[#E4E0D8] bg-white px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-[#1D4ED8]">
                                {item.language === "cpp" ? "C++" : item.language}
                              </span>
                              <span className="text-[11px] text-[#8A867E]">
                                {formatTimestamp(item.timestamp)}
                              </span>
                            </div>
                            <p className="mt-2 truncate font-mono text-xs font-medium text-[#141413]">
                              {firstLine}
                            </p>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5C5A55]">
                              {item.explanation}
                            </p>
                          </button>

                          <button
                            type="button"
                            onClick={() => onDelete(item.id)}
                            aria-label="Delete saved item"
                            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#8A867E] transition hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#E4E0D8] bg-[#FAF9F6] px-5 py-3.5">
                <button
                  type="button"
                  onClick={onClearAll}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#5C5A55] transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear All Saved History
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HistoryDrawer;
