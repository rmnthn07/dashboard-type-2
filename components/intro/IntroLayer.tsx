"use client";
import { forwardRef } from "react";
import { LogoMark } from "@/components/ui/LogoMark";

/**
 * Everything the boot screen needs:
 *  - `.intro-overlay`   dark blurred curtain, opened as an iris via the --r CSS variable
 *  - `.intro-flyer`     the logo tile; centred during the intro, then flown to the sidebar slot
 *  - `.intro-copy`      wordmark / subtitle / progress line
 */
export const IntroLayer = forwardRef<HTMLDivElement>(function IntroLayer(_, ref) {
  return (
    <div ref={ref} aria-hidden>
      <div className="intro-overlay fixed inset-0 z-[60]" data-intro="overlay" />

      <div className="pointer-events-none fixed inset-0 z-[61] flex flex-col items-center justify-center">
        <div data-intro="glow" className="absolute h-[360px] w-[360px] rounded-full opacity-0"
          style={{ background: "radial-gradient(circle, rgba(214,92,58,0.34) 0%, rgba(214,92,58,0) 68%)", transform: "translateY(-6px)" }} />
        <div className="intro-copy relative mt-[88px] flex flex-col items-center">
          <div data-intro="word" className="flex gap-[0.3em] text-[20px] font-semibold tracking-[0.3em] text-transparent">
            {"CODE XR".split("").map((ch, i) => (
              <span key={i} data-intro="letter"
                className="bg-clip-text opacity-0"
                style={{ backgroundImage: "linear-gradient(100deg,#6d625c 0%,#ffffff 45%,#6d625c 90%)", backgroundSize: "260% 100%", WebkitBackgroundClip: "text" }}>
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </div>
          <div data-intro="sub" className="mt-3 text-[10px] font-medium tracking-[0.22em] text-white/35 opacity-0">GLASS WORKSPACE · V22</div>
          <div className="mt-5 h-[2px] w-[110px] overflow-hidden rounded-full bg-white/10" data-intro="track">
            <div data-intro="bar" className="h-full w-full origin-left scale-x-0 rounded-full"
              style={{ background: "linear-gradient(90deg,#c63b28,#f2a27f)" }} />
          </div>
        </div>
      </div>

      {/* logo tile — positioned at the sidebar slot, offset to centre by GSAP */}
      <div data-intro="flyer" className="intro-flyer pointer-events-none fixed left-0 top-0 z-[70] grid h-10 w-10 place-items-center">
        <span data-intro="tile" className="absolute inset-0 rounded-[14px] bg-white opacity-0 shadow-[0_8px_18px_-8px_rgba(60,20,10,0.55)]" />
        <LogoMark size={24} id="fly" className="relative" />
      </div>
    </div>
  );
});
