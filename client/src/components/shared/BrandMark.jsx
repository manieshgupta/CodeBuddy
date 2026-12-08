import { Link } from "react-router-dom";

const BrandMark = ({ to = "/", size = "md" }) => {
  const iconSize = size === "sm" ? "h-8 w-8 rounded-lg" : "h-9 w-9 rounded-xl";
  const textSize = size === "sm" ? "text-base" : "text-lg";

  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="CodeBuddy Home"
    >
      <span
        className={`relative flex ${iconSize} items-center justify-center bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400 shadow-[0_0_24px_-4px_rgba(99,102,241,0.7)] ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-105`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4.5 w-4.5"
          aria-hidden="true"
        >
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="13.5" y1="5" x2="10.5" y2="19" />
        </svg>
      </span>
      <span
        className={`font-bold tracking-tight text-white ${textSize} flex items-center gap-1.5`}
      >
        CodeBuddy
      </span>
    </Link>
  );
};

export default BrandMark;
