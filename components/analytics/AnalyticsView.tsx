"use client";
import { motion } from "motion/react";
import { Download } from "lucide-react";
import { page } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatCards } from "@/components/dashboard/StatCards";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { ChannelDonut } from "@/components/dashboard/ChannelDonut";

export function AnalyticsView() {
  const { ready } = useBoot();
  return (
    <motion.div variants={page} initial="hidden" animate={ready ? "show" : "hidden"} exit="exit" className="flex flex-col gap-5">
      <PageHeader title="Analytics" subtitle="Revenue, channels and pipeline, all in one place">
        <button className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[12px] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.7)] transition-transform hover:-translate-y-0.5">
          <Download size={13} /> Download report
        </button>
      </PageHeader>
      <StatCards />
      <RevenueChart height={280} />
      <ChannelDonut wide />
    </motion.div>
  );
}
