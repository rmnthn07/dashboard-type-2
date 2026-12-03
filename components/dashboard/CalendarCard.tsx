"use client";
import { motion } from "motion/react";
import { CalendarDays, MapPin } from "lucide-react";
import { item } from "@/lib/motion";
import { EVENTS, WEEK } from "@/lib/data";

export function CalendarCard() {
  return (
    <motion.section variants={item} className="glass-card flex flex-col rounded-[32px] p-5">
      <div className="flex items-start gap-3">
        <span className="text-[44px] font-semibold leading-[0.9] tracking-[-0.04em] text-coral">09</span>
        <div className="mt-0.5 min-w-0 flex-1">
          <div className="text-[14px] font-semibold text-ink">Monday</div>
          <div className="mt-0.5 text-[11px] leading-snug text-ink/45">November 2026 · 2 events</div>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/80 text-ink/80 shadow-sm"><CalendarDays size={14} /></span>
      </div>

      <div className="mt-4 grid grid-cols-7 rounded-2xl bg-white/45 p-1 ring-1 ring-white/50">
        {WEEK.map((d, i) => (
          <div key={i} className={`flex flex-col items-center rounded-xl py-1.5 ${d.active ? "bg-coral text-white shadow-[0_8px_16px_-8px_rgba(200,60,40,0.9)]" : "text-ink"}`}>
            <span className={`text-[9px] font-medium ${d.active ? "text-white/80" : "text-ink/40"}`}>{d.d}</span>
            <span className="text-[12px] font-semibold leading-tight">{d.n}</span>
            <span className={`mt-0.5 h-1 w-1 rounded-full ${d.dot ? (d.active ? "bg-white" : "bg-coral") : "bg-transparent"}`} />
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-col gap-2">
        {EVENTS.map((e) => (
          <div key={e.title} className="flex items-center gap-3 rounded-2xl bg-white/55 px-3 py-2.5 ring-1 ring-white/50">
            <span className="w-[34px] text-[11px] font-medium text-ink/55">{e.time}</span>
            <span className="h-8 w-[3px] shrink-0 rounded-full" style={{ background: e.color }} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12px] font-semibold text-ink">{e.title}</div>
              <div className="mt-0.5 flex items-center gap-1 text-[10.5px] text-ink/45"><MapPin size={9} />{e.place}</div>
            </div>
            {e.next && <span className="rounded-full bg-coral/15 px-2 py-0.5 text-[9.5px] font-semibold text-coral">Next</span>}
          </div>
        ))}
      </div>
    </motion.section>
  );
}
