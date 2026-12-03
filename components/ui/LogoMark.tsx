"use client";
import { forwardRef } from "react";

/** The Code XR mark: two slanted strokes and a dot. `id` keeps gradients unique. */
export const LogoMark = forwardRef<SVGSVGElement, { size?: number; id?: string; className?: string }>(
  function LogoMark({ size = 24, id = "lm", className }, ref) {
    return (
      <svg ref={ref} width={size} height={size} viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
        <defs>
          <linearGradient id={`${id}-g`} x1="8" y1="40" x2="40" y2="6" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c63b28" />
            <stop offset="1" stopColor="#f08a70" />
          </linearGradient>
        </defs>
        <path className="lm-bar" d="M11 37 L21 11" stroke={`url(#${id}-g)`} strokeWidth="6" strokeLinecap="round" pathLength={1} />
        <path className="lm-bar" d="M23 37 L33 11" stroke={`url(#${id}-g)`} strokeWidth="6" strokeLinecap="round" pathLength={1} />
        <circle className="lm-dot" cx="40" cy="11" r="4.2" fill="#f2a27f" />
      </svg>
    );
  }
);
