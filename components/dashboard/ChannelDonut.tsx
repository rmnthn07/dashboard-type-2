"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { item } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { CHANNELS, CHANNEL_TOTAL } from "@/lib/data";

const R = 74, W = 17, C = 2 * Math.PI * R, GAP = 5;
const TOTAL = CHANNELS.reduce((a, c) => a + c.value, 0);

export function ChannelDonut({ wide = false, className = "" }: { wide?: boolean; className?: string }) {
  const { ready } = useBoot();
  const [active, setActive] = useState<number | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".donut-seg", { strokeDasharray: (i: number) => `0 ${C}` }, {
        strokeDasharray: (i: number) => `${(CHANNELS[i].value / TOTAL) * C - GAP} ${C}`,
        duration: 1.3, ease: "power3.inOut", stagger: 0.14, delay: 0.9,
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  let acc = 0;
  const cur = active === null ? null : CHANNELS[active];

  const donut = (
    <div className="relative mx-auto" style={{ width: 200, height: 200 }}>
      <svg viewBox="0 0 200 200" width="200" height="200" className="-rotate-90">
        <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(110,70,60,0.16)" strokeWidth={W} />
        {CHANNELS.map((c, i) => {
          const off = -acc; acc += (c.value / TOTAL) * C;
          return (
            <circle key={c.name} className="donut-seg cursor-pointer" cx="100" cy="100" r={R} fill="none" stroke={c.color}
              strokeWidth={active === i ? W + 5 : W} strokeLinecap="round" strokeDasharray={`0 ${C}`} strokeDashoffset={off}
              style={{ opacity: active === null || active === i ? 1 : 0.35, transition: "stroke-width .25s, opacity .25s" }}
              onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} />
          );
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="text-[22px] font-semibold tracking-tight text-ink">{cur ? cur.label : CHANNEL_TOTAL}</div>
          <div className="mt-0.5 text-[11px] text-ink/45">{cur ? cur.name : "revenue"}</div>
        </div>
      </div>
    </div>
  );

  const legend = (
    <div className={wide ? "flex w-full flex-col gap-3.5" : "mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5"}>
      {CHANNELS.map((c, i) => (
        <div key={c.name} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)}
          className={`flex items-center gap-2 text-[11.5px] transition-opacity ${active !== null && active !== i ? "opacity-40" : ""}`}>
          <i className="h-2 w-2 shrink-0 rounded-full" style={{ background: c.color }} />
          <span className="font-medium text-ink/65">{c.name}</span>
          {wide && (
            <span className="mx-2 h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
              <motion.span className="block h-full rounded-full" style={{ background: c.color }}
                initial={{ width: 0 }} animate={{ width: ready ? `${(c.value / TOTAL) * 100}%` : 0 }}
                transition={{ duration: 1.1, delay: 1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }} />
            </span>
          )}
          <span className={`font-semibold text-ink ${wide ? "" : "ml-auto"}`}>{c.label}</span>
        </div>
      ))}
    </div>
  );

  return (
    <motion.section ref={root} variants={item} className={`glass-card rounded-[30px] p-6 ${className}`}>
      <h3 className="text-[16px] font-semibold tracking-tight text-ink">Revenue by channel</h3>
      <p className="mt-1 text-[11.5px] text-ink/45">Last 6 months · point at a slice</p>
      {wide ? (
        <div className="mt-4 flex flex-wrap items-center gap-10">
          <div className="shrink-0">{donut}</div>
          <div className="min-w-[260px] flex-1">{legend}</div>
        </div>
      ) : (
        <div className="mt-5">{donut}{legend}</div>
      )}
    </motion.section>
  );
}
