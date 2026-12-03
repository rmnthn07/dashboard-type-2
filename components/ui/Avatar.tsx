const PALETTES = [
  ["#f8d2b0", "#d98b6a"], ["#cdd9f4", "#7f95c9"], ["#f4d4df", "#c97f9b"],
  ["#d3ead9", "#79b08a"], ["#f8e3b0", "#d0a34a"], ["#dcd0f2", "#9a86c9"],
];

export function Avatar({ name, i = 0, size = 36, className = "", style }: {
  name: string; i?: number; size?: number; className?: string; style?: React.CSSProperties;
}) {
  const [a, b] = PALETTES[i % PALETTES.length];
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-full font-semibold text-[#3b1d14] ${className}`}
      style={{
        width: size, height: size, fontSize: size * 0.38,
        background: `radial-gradient(circle at 32% 26%, #fff8 0%, transparent 40%), linear-gradient(145deg, ${a}, ${b})`,
        border: "2px solid rgba(255,255,255,0.95)",
        boxShadow: "0 6px 14px -6px rgba(60,20,10,0.55)",
        ...style,
      }}
    >
      {name[0]}
    </span>
  );
}
