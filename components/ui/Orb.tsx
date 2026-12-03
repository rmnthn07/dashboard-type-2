export function Orb({ size = 28 }: { size?: number }) {
  return (
    <span
      className="relative inline-block shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        background:
          "radial-gradient(circle at 30% 28%, #ffd7f0 0%, rgba(255,255,255,0) 38%), conic-gradient(from 210deg, #6d5bf5, #c06bf0, #ff8fb8, #7ab6ff, #6d5bf5)",
        boxShadow: "0 0 0 1.5px rgba(255,255,255,0.35) inset, 0 6px 14px -4px rgba(80,40,160,0.55)",
      }}
    />
  );
}
