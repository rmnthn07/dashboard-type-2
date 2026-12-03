"use client";
import { motion } from "motion/react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { item } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { STATS } from "@/lib/data";
import { ICONS } from "@/lib/icons";
import { ScrambleNumber } from "@/components/ui/ScrambleNumber";
import { Sparkline } from "@/components/ui/Sparkline";

export function StatCards() {
  const { ready } = useBoot();
  return (
    <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
      {STATS.map((s, i) => {
        const coral = s.variant === "coral";
        const Icon = ICONS[s.icon];
        const Trend = s.up ? TrendingUp : TrendingDown;
        return (
          <motion.article
            key={s.id}
            variants={item}
            whileHover={{ y: -4, transition: { type: "spring", stiffness: 300, damping: 20 } }}
            className={`relative flex min-h-[200px] flex-col overflow-hidden rounded-[28px] p-5 ${coral ? "coral-card" : "glass-card"}`}
          >
            <div className="relative z-10 flex items-start justify-between">
              <span className={`grid h-10 w-10 place-items-center rounded-full ${coral ? "bg-white/20 text-white" : "bg-white/85 text-ink shadow-sm"}`}>
                <Icon size={16} />
              </span>
              <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-semibold ${
                coral ? "bg-white text-coral-deep" : "bg-emerald-500/15 text-emerald-700"}`}>
                <Trend size={10} strokeWidth={2.8} />{s.delta.replace("-", "").replace("+", "")}
              </span>
            </div>
            <div className="relative z-10 mt-auto">
              <div className="text-[44px] font-semibold leading-none tracking-[-0.04em]">
                <ScrambleNumber to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} play={ready} delay={0.35 + i * 0.1} duration={1.6} />
              </div>
              <div className="mt-4 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold">{s.label}</div>
                  <div className={`mt-0.5 truncate text-[11px] ${coral ? "text-white/65" : "text-ink/45"}`}>{s.sub}</div>
                </div>
                <div className="-mb-0.5 shrink-0">
                  <Sparkline data={s.spark} color={coral ? "#fff" : "#e5533d"} play={ready} delay={0.9 + i * 0.1} width={82} />
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
