import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info } from "lucide-react";

const Toast = ({ message, tone = "sage" }) => {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-5 z-50 flex justify-end sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#E4E0D8] bg-white px-4 py-2.5 text-sm font-medium text-[#141413] shadow-[0_18px_36px_-12px_rgba(20,20,19,0.18)]"
          >
            {tone === "sage" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
            )}
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
