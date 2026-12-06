"use client";

import {
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ---------------------------------------------------------------------------
// Tactile Web Audio Micro-Tick (muted by default; pure synthesis, zero assets)
// Inspired by Rauno Freiberg's Devouring Details / Linear mechanical switches.
// ---------------------------------------------------------------------------
let audioCtx: AudioContext | null = null;
let soundEnabled = false;
const soundListeners = new Set<(enabled: boolean) => void>();

export function isTactileSoundEnabled() {
  return soundEnabled;
}

export function toggleTactileSound(): boolean {
  soundEnabled = !soundEnabled;
  for (const fn of soundListeners) fn(soundEnabled);
  if (soundEnabled) playTick("switch");
  return soundEnabled;
}

export function useTactileSound() {
  const [enabled, setEnabled] = useState(soundEnabled);
  useEffect(() => {
    const listener = (val: boolean) => setEnabled(val);
    soundListeners.add(listener);
    return () => {
      soundListeners.delete(listener);
    };
  }, []);
  return { enabled, toggle: toggleTactileSound };
}

export function playTick(kind: "tap" | "switch" = "tap") {
  if (!soundEnabled || typeof window === "undefined") return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      void audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    const startFreq = kind === "switch" ? 680 : 520;
    const endFreq = kind === "switch" ? 210 : 180;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.022);
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  } catch {
    // Ignore audio context restrictions
  }
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
  inView?: boolean;
}

/** Compositor-only entrance (transform + opacity, zero blur() repaints per baseline-ui) */
export function BlurFade({
  children,
  className = "",
  delay = 0,
  yOffset = 8,
  duration = 0.28,
  inView = false,
}: BlurFadeProps) {
  if (inView) {
    return (
      <motion.div
        initial={{ opacity: 0, y: yOffset }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration, delay, ease: EASE_OUT }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MetricNumberProps {
  value: string;
  className?: string;
}

export function MetricNumber({ value, className = "" }: MetricNumberProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.24, ease: EASE_OUT }}
      className={`inline-block tabular ${className}`}
    >
      {value}
    </motion.span>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  /** Enable subtle spring-smoothed 3D perspective tilt (ibelick/motion-primitives pattern) */
  tilt?: boolean;
  rotationFactor?: number;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "var(--spotlight)",
  tilt = false,
  rotationFactor = 4.2,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const springX = useSpring(tiltX, { stiffness: 280, damping: 24, mass: 0.35 });
  const springY = useSpring(tiltY, { stiffness: 280, damping: 24, mass: 0.35 });

  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [rotationFactor, -rotationFactor],
  );
  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-rotationFactor, rotationFactor],
  );

  const transform = useMotionTemplate`perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    if (tilt && rect.width > 0 && rect.height > 0) {
      tiltX.set(x / rect.width - 0.5);
      tiltY.set(y / rect.height - 0.5);
    }
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    if (tilt) {
      tiltX.set(0);
      tiltY.set(0);
    }
  };

  const background = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tilt ? { transform, transformStyle: "preserve-3d" } : undefined}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Spring-physics magnetic cursor pull for high-priority CTAs
 * (adapted from ibelick/motion-primitives Magnetic).
 */
export function Magnetic({
  children,
  intensity = 0.24,
  className = "",
}: {
  children: ReactNode;
  intensity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.22 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.22 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * intensity);
    y.set((e.clientY - cy) * intensity);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-·";

/** Restrained kinetic glyph scramble on value change or hover */
export function TextScramble({
  text,
  className = "",
  triggerOnHover = false,
}: {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);

  const runScramble = (target: string) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(target);
      return;
    }
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    const totalFrames = 14;
    let frame = 0;
    const step = () => {
      frame++;
      const progress = frame / totalFrames;
      const locked = Math.floor(progress * target.length);
      let out = "";
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (i < locked || ch === " " || ch === "\n") {
          out += ch;
        } else {
          out +=
            SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
        }
      }
      setDisplay(out);
      if (frame < totalFrames) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(target);
      }
    };
    frameRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [text]);

  return (
    <span
      onMouseEnter={triggerOnHover ? () => runScramble(text) : undefined}
      className={className}
    >
      {display}
    </span>
  );
}

/** Live ticking UTC+8 studio clock for real-time presence */
export function LiveUtc8Clock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState("UTC+8");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Shanghai",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const update = () => setTime(`UTC+8 ${fmt.format(new Date())}`);
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono tabular ${className}`}
    >
      <span className="relative flex size-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-65" />
        <span className="relative inline-flex rounded-full size-1.5 bg-emerald-500" />
      </span>
      <span>{time}</span>
    </span>
  );
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}
