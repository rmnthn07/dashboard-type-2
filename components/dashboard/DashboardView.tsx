"use client";
import { motion } from "motion/react";
import { Clock, Plus } from "lucide-react";
import { page } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { PageHeader } from "@/components/ui/PageHeader";
import { HeroCard } from "./HeroCard";
import { CalendarCard } from "./CalendarCard";
import { StatCards } from "./StatCards";
import { QuickActions } from "./QuickActions";
import { RevenueChart } from "./RevenueChart";
import { ChannelDonut } from "./ChannelDonut";

export function DashboardView() {
  const { ready } = useBoot();
  return (
    <motion.div variants={page} initial="hidden" animate={ready ? "show" : "hidden"} exit="exit" className="flex flex-col gap-5">
      <PageHeader title="Good afternoon, Code XR" subtitle="Sunday, November 8 · 7 things need your attention">
        <button className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12px] font-semibold text-ink/80 transition-transform hover:-translate-y-0.5">
          <Clock size={13} /> Activity log
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[12px] font-semibold text-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.7)] transition-transform hover:-translate-y-0.5">
          <Plus size={13} strokeWidth={2.6} /> Invite a member
        </button>
      </PageHeader>

      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <HeroCard />
        <CalendarCard />
      </div>
      <StatCards />
      <QuickActions />
      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <RevenueChart />
        <ChannelDonut />
      </div>
    </motion.div>
  );
}
