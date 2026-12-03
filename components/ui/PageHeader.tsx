"use client";
import { motion } from "motion/react";
import { item } from "@/lib/motion";

export function PageHeader({ title, subtitle, children }: { title: string; subtitle: string; children?: React.ReactNode }) {
  return (
    <motion.header variants={item} className="mb-6 flex items-start justify-between gap-6">
      <div>
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">{title}</h1>
        <p className="mt-2 text-[12.5px] text-ink/45">{subtitle}</p>
      </div>
      <div className="flex shrink-0 items-center gap-2.5 pt-1.5">{children}</div>
    </motion.header>
  );
}
