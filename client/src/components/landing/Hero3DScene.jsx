import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CheckCircle2, Layers, Sparkles } from "lucide-react";

const CODE_LINES = [
  { num: "01", tokens: [{ t: "def ", c: "text-[#1D4ED8] font-semibold" }, { t: "split_bill", c: "text-[#141413] font-semibold" }, { t: "(total, people, tip=15):", c: "text-[#5C5A55]" }] },
  { num: "02", tokens: [{ t: "    tip_amt = total * (tip / ", c: "text-[#141413]" }, { t: "100", c: "text-[#C2410C]" }, { t: ")", c: "text-[#141413]" }] },
  { num: "03", tokens: [{ t: "    grand = total + tip_amt", c: "text-[#141413]" }] },
  { num: "04", tokens: [{ t: "    ", c: "" }, { t: "return ", c: "text-[#1D4ED8] font-semibold" }, { t: "round(grand / people, ", c: "text-[#141413]" }, { t: "2", c: "text-[#C2410C]" }, { t: ")", c: "text-[#141413]" }] },
];

const PLAIN_CARDS = [
  {
    step: "01",
    badge: "Setup",
    text: "Takes the dinner bill, how many people ate, and an optional 15% tip.",
  },
  {
    step: "02",
    badge: "Tip Math",
    text: "Turns the percentage into dollars and adds it onto the original bill.",
  },
  {
    step: "03",
    badge: "Fair Split",
    text: "Divides the total evenly and rounds neatly to two decimal places.",
  },
];

const Hero3DScene = () => {
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [peeled, setPeeled] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  // Scroll-reactive depth peel for mobile & desktop browsing
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  // Pointer parallax values
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.7 });

  const scrollTilt = useTransform(scrollYProgress, [0, 1], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -6]);

  const handlePointerMove = (e) => {
    if (prefersReduced) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const isExpanded = peeled || isHovered;

  return (
    <div
      ref={stageRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-4xl"
    >
      {/* Tactile Stage Container */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[#E4E0D8] bg-gradient-to-b from-[#FFFFFF] via-[#FAF9F6] to-[#F2EFE9] px-4 pt-6 pb-8 shadow-[0_26px_60px_-24px_rgba(20,20,19,0.12)] sm:px-8 sm:pt-8 sm:pb-10">
        {/* Subtle Daylight Architectural Hairline Grid inside Stage */}
        <div
          aria-hidden="true"
          className="cb-editorial-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_45%,#000_45%,transparent_100%)]"
        />

        {/* Top Stage Control Strip */}
        <div className="relative z-20 mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5C5A55] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#15803D]" />
            <span>Code-to-Clarity Prism</span>
            <span className="hidden text-[#8A867E] sm:inline">
              • Move cursor or tap to separate layers
            </span>
          </div>

          <button
            type="button"
            onClick={() => setPeeled((prev) => !prev)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#141413] shadow-xs transition hover:border-[#FF4F17]/40 hover:bg-[#FAF9F6]"
          >
            <Layers className="h-3.5 w-3.5 text-[#FF4F17]" />
            <span>{isExpanded ? "Stack Layers" : "Peel Layers Apart"}</span>
          </button>
        </div>

        {/* 3D Isometric Layered Acrylic & Paper Stack */}
        <div className="cb-perspective relative z-10 mx-auto max-w-2xl py-2 sm:py-4">
          <motion.div
            style={
              prefersReduced
                ? undefined
                : {
                    rotateX: isHovered ? rotateX : scrollTilt,
                    rotateY: isHovered ? rotateY : 0,
                  }
            }
            className="cb-preserve-3d relative flex flex-col gap-3.5 sm:gap-4"
          >
            {/* LAYER 3 (TOP): Dense Warm-Paper Code Sheet that lifts in Z-space */}
            <motion.div
              animate={{
                y: isExpanded ? -6 : 6,
                scale: isExpanded ? 1.01 : 0.99,
              }}
              transition={{ type: "spring", stiffness: 170, damping: 22 }}
              style={{ transform: prefersReduced ? undefined : "translateZ(36px)" }}
              className="relative z-30 rounded-2xl border border-[#DFDBD2] bg-[#FDFCFA] p-4 shadow-[0_22px_40px_-16px_rgba(20,20,19,0.14)] sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE8DF] pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#FF4F17]" />
                  <span className="font-mono text-xs font-semibold text-[#141413]">
                    split_bill.py
                  </span>
                  <span className="rounded-md border border-[#E4E0D8] bg-[#F4F2EC] px-2 py-0.5 text-[11px] font-medium text-[#5C5A55]">
                    Layer 01 • Raw Code
                  </span>
                </div>
                <span className="text-[11px] font-medium text-[#8A867E]">
                  Python
                </span>
              </div>

              <div className="space-y-1 font-mono text-[11.5px] leading-relaxed sm:text-[13px]">
                {CODE_LINES.map((line) => (
                  <div
                    key={line.num}
                    className="flex items-start gap-3 rounded-lg px-2 py-0.5 hover:bg-[#F4F2EC]/70"
                  >
                    <span className="w-5 shrink-0 select-none text-right text-[11px] text-[#A29D94]">
                      {line.num}
                    </span>
                    <span className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words sm:whitespace-pre">
                      {line.tokens.map((tok, i) => (
                        <span key={i} className={tok.c}>
                          {tok.t}
                        </span>
                      ))}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* LAYER 2 (MIDDLE): Frosted Acrylic Connector Prism */}
            <motion.div
              animate={{
                y: isExpanded ? 0 : -14,
                opacity: isExpanded ? 1 : 0.72,
              }}
              transition={{ type: "spring", stiffness: 170, damping: 24 }}
              style={{ transform: prefersReduced ? undefined : "translateZ(18px)" }}
              className="relative z-20 mx-2 rounded-2xl border border-[#1D4ED8]/22 bg-white/78 px-4 py-2.5 backdrop-blur-md shadow-[0_14px_28px_-14px_rgba(29,78,216,0.16)] sm:mx-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Translating each line into everyday language
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#1D4ED8]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                    Line 01 → Setup
                  </span>
                  <span className="rounded-full bg-[#15803D]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                    Line 04 → Fair Split
                  </span>
                </div>
              </div>
            </motion.div>

            {/* LAYER 1 (BOTTOM): Crisp Pure-White Plain-English Reading Sheet */}
            <motion.div
              animate={{
                y: isExpanded ? 4 : -24,
              }}
              transition={{ type: "spring", stiffness: 165, damping: 24 }}
              className="relative z-10 rounded-2xl border border-[#E4E0D8] bg-white p-4 shadow-[0_20px_40px_-15px_rgba(20,20,19,0.09)] sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#15803D]" />
                  <span className="font-display text-xs font-bold tracking-wide text-[#141413] uppercase">
                    Plain-English Reading Sheet
                  </span>
                </div>
                <span className="rounded-full border border-[#15803D]/20 bg-[#15803D]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                  Reading Level: Beginner
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {PLAIN_CARDS.map((card) => (
                  <div
                    key={card.step}
                    className="rounded-xl border border-[#ECE8DF] bg-[#FAF9F6] p-3 text-left transition hover:border-[#1D4ED8]/30 hover:bg-white"
                  >
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                        {card.step}
                      </span>
                      <span className="text-[10.5px] font-semibold text-[#5C5A55]">
                        {card.badge}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#272624]">
                      {card.text}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero3DScene;
