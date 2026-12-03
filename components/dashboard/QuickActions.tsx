"use client";
import { motion } from "motion/react";
import { item } from "@/lib/motion";
import { QUICK_ACTIONS } from "@/lib/data";
import { ICONS } from "@/lib/icons";

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
      {QUICK_ACTIONS.map((a) => {
        const Icon = ICONS[a.icon];
        return (
          <motion.button
            key={a.title}
            variants={item}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.985 }}
            className="glass-pill flex items-center gap-3 rounded-[22px] px-3 py-2.5 text-left"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/85 text-ink shadow-sm"><Icon size={15} /></span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-semibold text-ink">{a.title}</span>
              <span className="block truncate text-[11px] text-ink/45">{a.sub}</span>
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
