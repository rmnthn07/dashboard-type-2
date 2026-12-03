"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { item } from "@/lib/motion";
import { useBoot } from "@/lib/boot";
import { PEOPLE } from "@/lib/data";
import { Avatar } from "@/components/ui/Avatar";
import { ScrambleNumber } from "@/components/ui/ScrambleNumber";

const SIZE = 232, C0 = SIZE / 2, R = 72, STROKE = 11, CIRC = 2 * Math.PI * R, ORBIT = R + 25;
const ANGLES = [-122, -58, -4, 54, 112, 178];
const TARGET = 68;

export function HeroCard() {
  const { ready } = useBoot();
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const cap = useRef<SVGCircleElement>(null);
  const pct = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const o = { p: 0 };
      const tl = gsap.timeline({ delay: 0.4 });
      tl.to(o, {
        p: TARGET, duration: 1.9, ease: "power3.inOut",
        onUpdate: () => {
          if (!ring.current || !cap.current || !pct.current) return;
          ring.current.style.strokeDashoffset = String(CIRC * (1 - o.p / 100));
          pct.current.textContent = `${Math.round(o.p)}%`;
          const a = (o.p / 100) * Math.PI * 2 - Math.PI / 2;
          cap.current.setAttribute("cx", String(C0 + R * Math.cos(a)));
          cap.current.setAttribute("cy", String(C0 + R * Math.sin(a)));
          cap.current.style.opacity = o.p > 1 ? "1" : "0";
        },
      }).fromTo(".orbit-avatar", { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.65, ease: "back.out(2.4)", stagger: 0.1 }, 0.9)
        .fromTo(".orbit-avatar", { y: 0 }, { y: -3, duration: 2.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: { each: 0.3, from: "random" } }, 2.2);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <motion.section ref={root} variants={item} className="coral-card relative min-h-[330px] overflow-hidden rounded-[32px] p-8">
      <div className="relative z-10 max-w-[360px]">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-medium ring-1 ring-white/30">
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-white/35"><span className="h-1.5 w-1.5 rounded-full bg-white" /></span>
          Sprint 24 · 4 teammates online
        </span>
        <h2 className="mt-5 text-[34px] font-semibold leading-[1.08] tracking-[-0.03em]">
          Your studio is on a{" "}
          <span className="relative inline-block font-serif text-[1.12em] font-normal italic tracking-normal">
            <span className="absolute inset-x-[-2px] bottom-[2px] top-[46%] rounded-[4px] bg-white/25" />
            <span className="relative">roll</span>
          </span>{" "}
          this week
        </h2>
        <p className="mt-3 max-w-[330px] text-[13px] leading-relaxed text-white/80">
          68% of the sprint is shipped and three launches are ready to go live.
        </p>

        <div className="mt-5 flex gap-5">
          {[
            { v: 12, s: "", l: "projects live" },
            { v: 7, s: "", l: "due today" },
            { v: 98, s: "%", l: "on time" },
          ].map((x, i) => (
            <div key={x.l} className="border-l border-white/35 pl-3">
              <div className="text-[21px] font-semibold leading-none">
                <ScrambleNumber to={x.v} suffix={x.s} play={ready} delay={0.5 + i * 0.12} duration={1.2} />
              </div>
              <div className="mt-1.5 text-[11px] text-white/60">{x.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2.5">
          <button className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-[12.5px] font-semibold text-ink shadow-[0_10px_22px_-10px_rgba(80,20,10,0.6)] transition-transform hover:-translate-y-0.5">
            View sprint <ArrowUpRight size={13} strokeWidth={2.6} />
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-semibold ring-1 ring-white/55 transition-colors hover:bg-white/15">
            <Plus size={13} strokeWidth={2.6} /> Add member
          </button>
        </div>
      </div>

      {/* progress ring + orbiting avatars */}
      <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 xl:block" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 -rotate-0">
          <circle cx={C0} cy={C0} r={R} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={STROKE} />
          <circle ref={ring} cx={C0} cy={C0} r={R} fill="none" stroke="#fff" strokeWidth={STROKE} strokeLinecap="round"
            strokeDasharray={CIRC} strokeDashoffset={CIRC} transform={`rotate(-90 ${C0} ${C0})`} />
          <circle ref={cap} cx={C0} cy={C0 - R} r="3.2" fill="#fff" stroke="rgba(214,70,45,0.9)" strokeWidth="2" style={{ opacity: 0 }} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <span ref={pct} className="block text-[30px] font-semibold leading-none tracking-tight">0%</span>
            <span className="mt-1 block text-[11px] text-white/65">shipped</span>
          </div>
        </div>
        {PEOPLE.map((n, i) => {
          const a = (ANGLES[i] * Math.PI) / 180;
          return (
            <span key={n} className="orbit-avatar absolute opacity-0"
              style={{ left: C0 + ORBIT * Math.cos(a) - 18, top: C0 + ORBIT * Math.sin(a) - 18 }}>
              <Avatar name={n} i={i} size={36} />
            </span>
          );
        })}
      </div>
    </motion.section>
  );
}
