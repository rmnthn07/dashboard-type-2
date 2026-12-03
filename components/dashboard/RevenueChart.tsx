"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { item } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { RANGES, revenueSeries, type Range } from "@/lib/data";

const TICKS = [60, 45, 30, 15, 0];

export function RevenueChart({ height = 250, className = "" }: { height?: number; className?: string }) {
  const { ready } = useBoot();
  const [range, setRange] = useState<Range>("6 months");
  const [hover, setHover] = useState<number | null>(null);
  const s = useMemo(() => revenueSeries(range), [range]);
  const plot = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const n = s.months.length;
  const barW = n > 6 ? 9 : 15;

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".rev-bar", { scaleY: 0 }, {
        scaleY: 1, duration: 1.1, ease: "power3.out", stagger: { each: 0.05, from: "start" },
        delay: first.current ? 0.9 : 0,
      });
    }, plot);
    first.current = false;
    return () => ctx.revert();
  }, [ready, range]);

  return (
    <motion.section variants={item} className={`glass-card rounded-[30px] p-6 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-[16px] font-semibold tracking-tight text-ink">Revenue</h3>
          <p className="mt-1 text-[11.5px] text-ink/45">${s.total}K profit from {s.deals} deals in the last {range}</p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="flex rounded-full bg-white/60 p-1 ring-1 ring-white/60">
            {RANGES.map((r) => (
              <button key={r} onClick={() => setRange(r)} className={`relative rounded-full px-3.5 py-1.5 text-[11.5px] font-medium transition-colors ${r === range ? "text-white" : "text-ink/60 hover:text-ink"}`}>
                {r === range && <motion.span layoutId="range-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                <span className="relative">{r}</span>
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[12px] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.7)] transition-transform hover:-translate-y-0.5">
            <Plus size={13} strokeWidth={2.6} /> Record a deal
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 text-[11px] font-medium text-ink/65">
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-coral" />Profit</span>
        <span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-ink" />Cost</span>
      </div>

      <div className="mt-3 flex gap-3">
        <div className="flex flex-col justify-between text-right text-[10px] text-ink/35" style={{ height }}>
          {TICKS.map((t) => <span key={t} className="leading-none">{t === 0 ? "0" : `${t}K`}</span>)}
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-0 flex flex-col justify-between" style={{ height }}>
            {TICKS.map((t) => <span key={t} className="h-px w-full border-t border-dashed border-ink/10" />)}
          </div>
          <div ref={plot} className="relative grid" style={{ height, gridTemplateColumns: `repeat(${n}, 1fr)` }} onMouseLeave={() => setHover(null)}>
            {s.months.map((m, i) => (
              <div key={m} className="relative flex items-end justify-center gap-1.5" onMouseEnter={() => setHover(i)}>
                <span className={`absolute inset-y-0 inset-x-1 rounded-2xl transition-opacity ${hover === i ? "opacity-100" : "opacity-0"}`} style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0))" }} />
                <span className="rev-bar relative origin-bottom rounded-full" style={{ width: barW, height: `${(s.profit[i] / 60) * 100}%`, background: "linear-gradient(180deg,#f2705a,#d4412c)", boxShadow: "0 8px 16px -8px rgba(214,70,45,0.8)" }} />
                <span className="rev-bar relative origin-bottom rounded-full bg-ink" style={{ width: barW, height: `${(s.cost[i] / 60) * 100}%` }} />
                {hover === i && (
                  <span className="pointer-events-none absolute -top-1 z-10 -translate-y-full whitespace-nowrap rounded-xl bg-ink px-2.5 py-1.5 text-[10.5px] font-medium text-white shadow-xl">
                    {m} · ${s.profit[i]}K profit · ${s.cost[i]}K cost
                  </span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-2.5 grid text-center text-[10.5px] text-ink/40" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
            {s.months.map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
