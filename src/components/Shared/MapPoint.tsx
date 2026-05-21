export function MapPoint({
  x,
  y,
  size,
}: {
  x: string;
  y: string;
  size: "small" | "medium" | "large";
}) {
  const s =
    size === "large" ? "w-4 h-4" : size === "medium" ? "w-3 h-3" : "w-2 h-2";
  return (
    <div
      className={`absolute ${s} rounded-full bg-[#c8a96e] shadow-[0_0_15px_#c8a96e] animate-pulse`}
      style={{ left: x, top: y }}
    />
  );
}
