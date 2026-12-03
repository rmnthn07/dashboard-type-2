"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  to: number; prefix?: string; suffix?: string; decimals?: number;
  play: boolean; delay?: number; duration?: number; className?: string;
};

const fmt = (v: number, d: number, p: string, s: string) =>
  p + v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) + s;

/** GSAP-driven count-up whose digits flicker until they settle — the glitchy odometer from the reference. */
export function ScrambleNumber({ to, prefix = "", suffix = "", decimals = 0, play, delay = 0, duration = 1.5, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!play) { el.textContent = fmt(0, decimals, prefix, suffix); return; }
    const o = { p: 0 };
    const tween = gsap.to(o, {
      p: 1, duration, delay, ease: "power3.out",
      onStart: () => { el.textContent = fmt(0, decimals, prefix, suffix); },
      onUpdate: () => {
        const s = fmt(to * o.p, decimals, prefix, suffix);
        el.textContent = o.p > 0.94 ? s : s.replace(/\d/g, (d) => (Math.random() < (1 - o.p) * 0.85 ? String((Math.random() * 10) | 0) : d));
      },
      onComplete: () => { el.textContent = fmt(to, decimals, prefix, suffix); },
    });
    return () => { tween.kill(); };
  }, [play, to, prefix, suffix, decimals, delay, duration]);

  return <span ref={ref} className={`tabular-nums ${className ?? ""}`}>{fmt(0, decimals, prefix, suffix)}</span>;
}
