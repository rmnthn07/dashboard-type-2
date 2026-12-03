"use client";
import { useEffect, useId, useMemo, useRef } from "react";
import gsap from "gsap";

export function Sparkline({ data, color, play, delay = 0, width = 92, height = 38 }: {
  data: readonly number[]; color: string; play: boolean; delay?: number; width?: number; height?: number;
}) {
  const id = useId().replace(/:/g, "");
  const line = useRef<SVGPathElement>(null);
  const area = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);

  const { d, fill, last } = useMemo(() => {
    const min = Math.min(...data), max = Math.max(...data);
    const pts = data.map((v, i) => [(i / (data.length - 1)) * (width - 6) + 2, height - 6 - ((v - min) / (max - min || 1)) * (height - 12)]);
    const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    const l = pts[pts.length - 1];
    return { d, fill: `${d} L${l[0]} ${height} L${pts[0][0]} ${height} Z`, last: l };
  }, [data, width, height]);

  useEffect(() => {
    if (!play) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(line.current, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, delay, ease: "power2.inOut" });
      gsap.fromTo(area.current, { opacity: 0 }, { opacity: 1, duration: 0.9, delay: delay + 0.5 });
      gsap.fromTo(dot.current, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, delay: delay + 1.15, ease: "back.out(3)" });
    });
    return () => ctx.revert();
  }, [play, delay]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={`sp-${id}`} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor={color} stopOpacity=".28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path ref={area} d={fill} fill={`url(#sp-${id})`} opacity={0} />
      <path ref={line} d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1} />
      <circle ref={dot} cx={last[0]} cy={last[1]} r="2.6" fill={color === "#fff" ? "#fff" : "#fff"} stroke={color} strokeWidth="1.5" />
    </svg>
  );
}
