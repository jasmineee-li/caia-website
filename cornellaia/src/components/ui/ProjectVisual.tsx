"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * One motion per project. Every variant paints the same halftone lattice, so the five
 * read as one family, and differs only in the scalar field that drives each dot's size
 * and colour.
 */
export type ProjectVisualVariant = "split" | "settle" | "rationalize" | "scan" | "cascade";

type RGB = readonly [number, number, number];

const INK: RGB = [20, 19, 19];
const BLUE: RGB = [12, 77, 162];
const RED: RGB = [227, 44, 45];

const TAU = Math.PI * 2;

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
/** A gaussian bump of width w, peaking at x = 0. */
const bump = (x: number, w: number) => Math.exp(-(x * x) / (w * w));
const mix = (a: RGB, b: RGB, k: number): RGB => {
  const t = clamp01(k);
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
};

interface Sample {
  /** Dot strength, 0 to 1. */
  f: number;
  /** The colour this dot tends toward at full strength. */
  accent: RGB;
}

/** Deterministic, so a paused or reduced-motion frame always looks the same. */
function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

type Field = (u: number, v: number, t: number) => Sample;

/**
 * One stream of dots runs in from the left and forks into two, the upper one holding
 * the trained behaviour and the lower one drifting red.
 */
const split: Field = (u, v, t) => {
  const fork = 0.3;
  const spread = Math.max(0, u - fork) * 0.78;
  const w = 0.1 - 0.035 * smooth((u - fork) / 0.6);
  const pulse = (phase: number) => 0.4 + 0.6 * (0.5 + 0.5 * Math.sin((u * 6.5 - t * 1.05 + phase) * Math.PI));
  if (u < fork) {
    const f = bump(v - 0.5, w) * pulse(0);
    return { f, accent: BLUE };
  }
  const high = bump(v - (0.5 - spread), w) * pulse(0);
  const low = bump(v - (0.5 + spread), w) * pulse(0.75);
  return { f: Math.max(high, low), accent: high >= low ? BLUE : RED };
};

/** Impulses arrive, ripple outward and damp away, leaving the field at rest. */
const settle: Field = (u, v, t) => {
  let f = 0.14 + 0.05 * Math.sin(t * 0.8 + (u + v) * 3.4);
  for (let k = 0; k < 3; k += 1) {
    const period = 2.4;
    const index = Math.floor(t / period) - k;
    if (index < 0) continue;
    const age = t - (index + k) * period + k * period;
    if (age < 0) continue;
    const cx = 0.3 + rand(index * 3 + 1) * 0.55;
    const cy = 0.25 + rand(index * 3 + 2) * 0.5;
    const d = Math.hypot(u - cx, v - cy);
    f += 1.05 * bump(d - 0.5 * age, 0.08) * Math.exp(-age / 1.15);
  }
  return { f, accent: BLUE };
};

/**
 * An orderly lattice in which one cell breaks rank, swells red and sends out a ring of
 * justification before falling back into line.
 */
const rationalize: Field = (u, v, t) => {
  const period = 3.4;
  const index = Math.floor(t / period);
  const age = t - index * period;
  const cx = 0.34 + rand(index * 5 + 3) * 0.5;
  const cy = 0.24 + rand(index * 5 + 4) * 0.52;
  const d = Math.hypot(u - cx, v - cy);
  const core = bump(d, 0.055) * smooth(age / 0.25) * (1 - smooth((age - 2.1) / 0.9));
  const ring = 0.7 * bump(d - 0.33 * age, 0.05) * (1 - smooth(age / 2.5));
  const hot = core + ring;
  return { f: 0.13 + hot, accent: mix(BLUE, RED, hot * 1.8) };
};

/** A gantry head traverses the plate, lighting each well as it passes and leaving a trail. */
const scan: Field = (u, v, t) => {
  const period = 3.6;
  const head = ((t % period) / period) * 1.2 - 0.1;
  const dx = u - head;
  const beam = bump(dx, 0.03);
  const trail = dx < 0 ? 0.5 * Math.exp(dx * 5.5) : 0;
  const wellX = Math.abs(((u * 7) % 1) - 0.5) < 0.18;
  const wellY = Math.abs(((v * 4.5) % 1) - 0.5) < 0.22;
  const plate = wellX && wellY ? 0.2 : 0.05;
  const hot = beam + trail;
  return { f: Math.min(1, plate + hot), accent: mix(BLUE, BLUE, hot) };
};

/** One decision sets off the next, each front wider and hotter than the last. */
const cascade: Field = (u, v, t) => {
  const period = 4.4;
  const a = t % period;
  const d = Math.hypot(u - 0.2, v - 0.62);
  const tail = 1 - smooth((a - 3.2) / 1.1);
  let f = 0.09;
  for (let k = 0; k < 4; k += 1) {
    const age = a - k * 0.52;
    if (age <= 0) continue;
    f += (0.26 + k * 0.17) * bump(d - 0.3 * age, 0.05) * tail;
  }
  return { f, accent: mix(BLUE, RED, (f - 0.09) * 1.7) };
};

const FIELDS: Record<ProjectVisualVariant, Field> = { split, settle, rationalize, scan, cascade };

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
  className?: string;
  /** Lattice pitch in CSS px. */
  pitch?: number;
  /** Largest dot radius in CSS px. */
  maxRadius?: number;
  /**
   * "corner" gathers the lattice into a quarter disc in the bottom right, for a card.
   * "left" fades it out toward the left edge only, for the dialog's hero band.
   */
  fade?: "corner" | "left";
}

/**
 * A halftone lattice animated by the project's own field. Decorative, paused when it
 * scrolls out of view, and drawn as a single still frame when the visitor asks for
 * reduced motion.
 */
export default function ProjectVisual({
  variant,
  className,
  pitch = 15,
  maxRadius = 3.2,
  fade = "left",
}: ProjectVisualProps) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const field = FIELDS[variant];
    const minRadius = 0.65;
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (seconds: number) => {
      if (width === 0 || height === 0) return;
      context.clearRect(0, 0, width, height);
      for (let y = pitch * 0.5; y < height + pitch; y += pitch) {
        const v = y / height;
        for (let x = pitch * 0.5; x < width + pitch; x += pitch) {
          const u = x / width;
          const falloff =
            fade === "corner"
              ? 1 - smooth((Math.hypot(1 - u, 1 - v) - 0.46) / 0.54)
              : smooth(u / 0.55);
          if (falloff <= 0.01) continue;
          const sample = field(u, v, seconds);
          const f = clamp01(sample.f) * falloff;
          const colour = mix(INK, sample.accent, smooth(f * 1.4));
          const alpha = (0.09 + f * 0.95) * falloff;
          context.fillStyle = `rgba(${Math.round(colour[0])}, ${Math.round(colour[1])}, ${Math.round(colour[2])}, ${alpha.toFixed(3)})`;
          context.beginPath();
          context.arc(x, y, minRadius + f * (maxRadius - minRadius), 0, TAU);
          context.fill();
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new ResizeObserver(() => {
      resize();
      draw(motionQuery.matches ? 1.4 : last / 1000);
    });
    observer.observe(canvas);

    let intersection: IntersectionObserver | null = null;
    const start = performance.now();

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return;
      last = now;
      draw((now - start) / 1000);
    };

    const run = () => {
      if (motionQuery.matches) {
        resize();
        draw(1.4);
        return;
      }
      frame = requestAnimationFrame(loop);
      intersection = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      });
      intersection.observe(canvas);
    };

    const onMotionChange = () => {
      cancelAnimationFrame(frame);
      intersection?.disconnect();
      intersection = null;
      run();
    };

    resize();
    run();
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection?.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [variant, pitch, maxRadius, fade]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none block h-full w-full", className)} />;
}
