import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import * as THREE from "three";
import { SUPPORTED_LANGUAGES } from "../../data/samples";

/**
 * Hardware-accelerated Three.js WebGL subtle depth scene (glowing torus rings + starfield).
 * Gracefully skips rendering if WebGL is unavailable, and scales camera distance on mobile.
 */
const WebGLAmbientStage = ({ pointerRef }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 420;
    const isSmall = width < 480;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = isSmall ? 8.2 : 6.4;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer luminous indigo ring
    const ringGeo1 = new THREE.TorusGeometry(2.35, 0.018, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.34,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.35;
    ring1.rotation.y = Math.PI * 0.12;
    group.add(ring1);

    // Inner cyan orbital ring
    const ringGeo2 = new THREE.TorusGeometry(1.72, 0.014, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.35;
    group.add(ring2);

    // Subtle wireframe icosahedron crystal for depth
    const crystalGeo = new THREE.IcosahedronGeometry(1.05, 1);
    const crystalMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    group.add(crystal);

    // Ambient floating depth particles
    const particleCount = isSmall ? 48 : 85;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 3.2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      color: 0xc7d2fe,
      size: isSmall ? 0.045 : 0.038,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    group.add(particles);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.position.z = w < 480 ? 8.2 : 6.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetX = pointerRef.current.y * 0.35 + Math.sin(t * 0.45) * 0.08;
      const targetY = pointerRef.current.x * 0.45 + t * 0.14;

      group.rotation.x += (targetX - group.rotation.x) * 0.05;
      group.rotation.y += (targetY - group.rotation.y) * 0.05;

      ring1.rotation.z = t * 0.16;
      ring2.rotation.z = -t * 0.22;
      crystal.rotation.x = t * 0.2;
      crystal.rotation.y = t * 0.28;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-3xl opacity-85"
    />
  );
};

const Hero3DScene = () => {
  const stageRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeLangIndex, setActiveLangIndex] = useState(0);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 130, damping: 20, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const currentLang = SUPPORTED_LANGUAGES[activeLangIndex];
  const codeLines = currentLang.code.split("\n");
  const currentStep =
    currentLang.steps[activeStepIndex % currentLang.steps.length];

  // Auto-cycle highlighted explanation step every 3.4s for effortless life
  useEffect(() => {
    const id = setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % currentLang.steps.length);
    }, 3400);
    return () => clearInterval(id);
  }, [currentLang.steps.length]);

  // Subtle auto-orbit on touch/mobile or when idle
  useEffect(() => {
    let raf;
    let isPointerInside = false;
    const stage = stageRef.current;

    const onEnter = () => {
      isPointerInside = true;
    };
    const onLeave = () => {
      isPointerInside = false;
    };

    stage?.addEventListener("pointerenter", onEnter);
    stage?.addEventListener("pointerleave", onLeave);

    const tick = (now) => {
      if (!isPointerInside) {
        const t = now * 0.0007;
        const autoX = Math.sin(t) * 0.16;
        const autoY = Math.cos(t * 0.8) * 0.12;
        mouseX.set(autoX);
        mouseY.set(autoY);
        pointerRef.current = { x: autoX, y: autoY };
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      stage?.removeEventListener("pointerenter", onEnter);
      stage?.removeEventListener("pointerleave", onLeave);
    };
  }, [mouseX, mouseY]);

  const handlePointerMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
    pointerRef.current = { x: nx, y: ny };
  };

  const handleSelectLanguage = (idx) => {
    setActiveLangIndex(idx);
    setActiveStepIndex(0);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      className="cb-perspective relative mx-auto w-full max-w-[600px] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0B0D16]/75 p-4 sm:p-6 lg:p-7 shadow-[0_30px_90px_-30px_rgba(79,70,229,0.45)]"
    >
      {/* True Three.js WebGL 3D ambient backdrop */}
      <WebGLAmbientStage pointerRef={pointerRef} />

      {/* Radial spotlight inside stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.22),transparent_65%)]"
      />

      {/* Interactive 3D Floating Workspace Assembly */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="cb-preserve-3d relative z-10 flex flex-col gap-3.5 sm:gap-4"
      >
        {/* Top Interactive Language Bar (Floating Layer) */}
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-[#101322]/90 px-3 py-2.5 backdrop-blur-xl shadow-lg"
          style={{ transform: "translateZ(24px)" }}
        >
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 hidden text-xs font-medium text-slate-400 sm:inline">
              {currentLang.file}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {SUPPORTED_LANGUAGES.map((lang, idx) => {
              const active = idx === activeLangIndex;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => handleSelectLanguage(idx)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all ${
                    active
                      ? "bg-indigo-500/25 text-white ring-1 ring-indigo-400/50 shadow-[0_0_14px_-2px_rgba(99,102,241,0.6)]"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Code Canvas Panel */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080A12]/92 p-3.5 sm:p-4 backdrop-blur-xl shadow-2xl"
          style={{ transform: "translateZ(16px)" }}
        >
          {/* Subtle animated scanning light beam */}
          <div
            aria-hidden="true"
            className="cb-scan-beam pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-indigo-500/20 via-sky-400/10 to-transparent"
          />

          <div className="relative z-10 space-y-1 font-mono text-[11.5px] leading-relaxed sm:text-[13px]">
            {codeLines.map((line, lineIdx) => {
              const isHighlighted = lineIdx === currentStep.line;
              return (
                <div
                  key={`${currentLang.id}-${lineIdx}`}
                  className={`flex items-start gap-2.5 rounded-lg px-2 py-1 transition-all duration-300 ${
                    isHighlighted
                      ? "bg-indigo-500/20 ring-1 ring-indigo-400/40 text-white"
                      : "text-slate-300/85"
                  }`}
                >
                  <span className="w-4 shrink-0 select-none text-right text-[11px] text-slate-500">
                    {lineIdx + 1}
                  </span>
                  <span className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words sm:whitespace-pre">
                    {line}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Elevated Plain-English Explanation Card */}
        <div
          className="relative rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-[#14192E]/95 via-[#111526]/95 to-[#0D101E]/95 p-4 backdrop-blur-2xl shadow-[0_24px_48px_-16px_rgba(99,102,241,0.42)]"
          style={{ transform: "translateZ(26px)" }}
        >
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 text-white shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-indigo-200 uppercase">
                Plain-English Breakdown
              </span>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              <Check className="h-3 w-3" />
              Instant clarity
            </span>
          </div>

          {/* Interactive Step Pills */}
          <div className="space-y-2">
            {currentLang.steps.map((step, idx) => {
              const isCurrent = idx === activeStepIndex % currentLang.steps.length;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3 py-2 text-left transition-all ${
                    isCurrent
                      ? "border-indigo-400/40 bg-indigo-500/15 shadow-sm"
                      : "border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.05]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isCurrent
                        ? "bg-indigo-500 text-white"
                        : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-xs font-semibold sm:text-[13px] ${
                        isCurrent ? "text-white" : "text-slate-300"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-slate-400 sm:text-xs">
                      {step.body}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero3DScene;
