import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { AUDIENCE_INDEX, SUPPORTED_LANGUAGES } from "../../data/samples";

const AudienceIndex = () => {
  const navigate = useNavigate();

  const handleTryForAudience = (langId) => {
    const sample =
      SUPPORTED_LANGUAGES.find((item) => item.id === langId) ||
      SUPPORTED_LANGUAGES[0];
    navigate("/explainer", {
      state: {
        sampleLanguage: sample.id,
        sampleCode: sample.code,
      },
    });
  };

  return (
    <section
      id="who-its-for"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E4E0D8] pb-8 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#5C5A55] uppercase">
            Built For Curious Minds
          </span>
          <h2 className="font-editorial mt-3 text-4xl leading-[1.06] text-[#141413] sm:text-5xl">
            Whoever you are, code should{" "}
            <span className="italic">make sense.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[#5C5A55]">
          Designed for everyday learners and builders—not just lifelong
          programmers.
        </p>
      </div>

      {/* 4-Column Editorial Typographic Strip */}
      <div className="grid grid-cols-1 divide-y divide-[#E4E0D8] border-b border-[#E4E0D8] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {AUDIENCE_INDEX.map((item, idx) => (
          <div
            key={item.index}
            className={`flex flex-col justify-between gap-6 py-8 sm:px-6 ${
              idx === 0 ? "sm:pl-0" : ""
            } ${idx === 3 ? "lg:pr-0" : ""} ${
              idx >= 2 ? "sm:border-t sm:border-[#E4E0D8] lg:border-t-0" : ""
            } ${idx % 2 === 1 ? "sm:border-l sm:border-[#E4E0D8] lg:border-l" : ""}`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#FF4F17]">
                  {item.index}
                </span>
                <span className="text-xs font-semibold text-[#8A867E]">
                  {item.role}
                </span>
              </div>
              <h3 className="font-display mt-5 text-lg font-bold leading-snug text-[#141413]">
                {item.headline}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5A55]">
                {item.body}
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleTryForAudience(item.sampleLang)}
              className="group inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-1 text-xs font-semibold text-[#141413] transition hover:text-[#FF4F17]"
            >
              <span>Try an example</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AudienceIndex;
