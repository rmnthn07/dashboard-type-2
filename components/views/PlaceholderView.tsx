"use client";
import { motion } from "motion/react";
import { item, page } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { PageHeader } from "@/components/ui/PageHeader";

export function PlaceholderView({ title }: { title: string }) {
  const { ready } = useBoot();
  return (
    <motion.div variants={page} initial="hidden" animate={ready ? "show" : "hidden"} exit="exit">
      <PageHeader title={title} subtitle="This page isn't in the reference video yet" />
      <motion.div variants={item} className="glass-card grid min-h-[320px] place-items-center rounded-[30px] p-10 text-center">
        <p className="max-w-[320px] text-[13px] leading-relaxed text-ink/55">
          Add your {title.toLowerCase()} page in <code className="rounded bg-white/60 px-1.5 py-0.5 text-[12px]">components/views</code> and register it in <code className="rounded bg-white/60 px-1.5 py-0.5 text-[12px]">AppShell.tsx</code>.
        </p>
      </motion.div>
    </motion.div>
  );
}
