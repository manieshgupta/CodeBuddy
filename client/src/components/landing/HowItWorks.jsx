import { ClipboardPaste, Languages, BookOpenCheck } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: ClipboardPaste,
    title: "Paste your code",
    description:
      "Drop in any snippet from a class assignment, tutorial, or work project—even if you have no idea where to begin.",
    accent: "from-indigo-500 to-violet-500",
  },
  {
    number: "02",
    icon: Languages,
    title: "Pick your language",
    description:
      "Select JavaScript, Python, Java, or C++ in a single click so CodeBuddy tailors the walkthrough to what you are reading.",
    accent: "from-violet-500 to-sky-500",
  },
  {
    number: "03",
    icon: BookOpenCheck,
    title: "Understand it instantly",
    description:
      "Read a calm, numbered plain-English breakdown in seconds—then copy it straight into your notes or share it with your team.",
    accent: "from-sky-400 to-emerald-400",
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-300 uppercase">
          Simple by Design
        </span>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
          From confusion to clarity in{" "}
          <span className="cb-gradient-text">three quick steps</span>
        </h2>
        <p className="mt-4 text-base text-slate-400 sm:text-lg">
          No complicated setup or learning curve. Just paste and read.
        </p>
      </div>

      <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Desktop subtle connecting line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-indigo-500/30 via-sky-400/40 to-emerald-400/30 md:block"
        />

        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="cb-glass-card relative flex flex-col rounded-2xl p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="mb-5 flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${step.accent} text-white shadow-lg ring-1 ring-white/20`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-widest text-slate-500">
                  STEP {step.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HowItWorks;
