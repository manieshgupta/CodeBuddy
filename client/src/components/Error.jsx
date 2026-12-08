import { AlertCircle } from "lucide-react";

const Error = ({ error }) => {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
    >
      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-rose-100">
          Couldn&apos;t generate an explanation
        </p>
        <p className="mt-1 text-xs leading-relaxed text-rose-200/85 sm:text-sm">
          {error}
        </p>
      </div>
    </div>
  );
};

export default Error;
