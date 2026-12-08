const AmbientBackdrop = ({ variant = "landing" }) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="cb-grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_40%,transparent_100%)]" />

      {/* Top indigo-violet hero aura */}
      <div
        className="cb-pulse-glow absolute -top-44 left-1/2 h-[520px] w-[min(960px,130vw)] -translate-x-1/2 rounded-full blur-[120px]"
        style={{
          background:
            variant === "workspace"
              ? "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.12) 45%, transparent 72%)"
              : "radial-gradient(circle, rgba(99,102,241,0.3) 0%, rgba(139,92,246,0.16) 45%, transparent 72%)",
        }}
      />

      {/* Secondary cyan accent glow */}
      <div
        className="absolute top-[28%] right-[-140px] h-[420px] w-[420px] rounded-full blur-[130px] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(99,102,241,0.08) 55%, transparent 75%)",
        }}
      />

      {/* Bottom subtle violet wash */}
      <div
        className="absolute -bottom-52 left-[-120px] h-[420px] w-[420px] rounded-full blur-[130px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.24) 0%, transparent 70%)",
        }}
      />
    </div>
  );
};

export default AmbientBackdrop;
