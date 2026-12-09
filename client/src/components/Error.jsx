import { AlertTriangle } from "lucide-react";

const Error = ({ error }) => {
  return (
    <div
      role="alert"
      className="flex items-start gap-3.5 rounded-2xl border border-[#FF4F17]/35 bg-[#FFF7F4] p-4 text-sm text-[#141413]"
    >
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FF4F17]/12 text-[#FF4F17]">
        <AlertTriangle className="h-4.5 w-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display font-bold text-[#141413]">
          Could not finish the translation
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#5C5A55] sm:text-sm">
          {error}
        </p>
      </div>
    </div>
  );
};

export default Error;
