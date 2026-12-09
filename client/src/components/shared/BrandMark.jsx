import { Link } from "react-router-dom";

const BrandMark = ({ to = "/", size = "md" }) => {
  const boxSize = size === "sm" ? "h-8 w-8 rounded-lg" : "h-9 w-9 rounded-xl";
  const textSize = size === "sm" ? "text-[15px]" : "text-[17px]";

  return (
    <Link
      to={to}
      className="group inline-flex min-h-[44px] items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4F17] focus-visible:ring-offset-2 rounded-lg"
      aria-label="CodeBuddy Home"
    >
      {/* Bespoke Layered Paper & Vermilion Sheet Mark */}
      <span
        className={`relative flex ${boxSize} shrink-0 items-center justify-center bg-[#141413] shadow-[0_6px_14px_-6px_rgba(20,20,19,0.45)] transition-transform duration-200 group-hover:-rotate-3`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 28 28"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          {/* Back paper sheet */}
          <rect
            x="4"
            y="6"
            width="12"
            height="16"
            rx="2.5"
            fill="#FAF9F6"
          />
          {/* Front vermilion translation sheet */}
          <rect
            x="11"
            y="6"
            width="13"
            height="16"
            rx="2.5"
            fill="#FF4F17"
          />
          {/* Plain-English reading lines */}
          <path
            d="M14.5 11.5h6M14.5 15h4"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span
        className={`font-display font-extrabold tracking-tight text-[#141413] ${textSize}`}
      >
        CodeBuddy
      </span>
    </Link>
  );
};

export default BrandMark;
