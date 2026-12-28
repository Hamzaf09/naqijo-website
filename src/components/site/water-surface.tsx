import { cn } from "@/lib/utils";

/**
 * A living water line: three translucent wave layers drifting at different
 * speeds. Decorative only, pure CSS (no JS, GPU transforms), and still for
 * visitors who prefer reduced motion. Each path repeats every 1200 units, so
 * sliding by half its width loops without a seam.
 *
 * `className` sets the height; `colors` are back → front.
 */
const LAYERS = [
  { d: "M0 52Q150 20 300 52T600 52T900 52T1200 52T1500 52T1800 52T2100 52T2400 52V120H0Z", s: "26s", o: 0.35 },
  { d: "M0 62Q200 30 400 62T800 62T1200 62T1600 62T2000 62T2400 62V120H0Z", s: "19s", o: 0.55, back: true },
  { d: "M0 78Q300 46 600 78T1200 78T1800 78T2400 78V120H0Z", s: "14s", o: 1 },
];

export function WaterSurface({
  className,
  colors = ["var(--sky)", "var(--naqi-blue)", "var(--bg)"],
}: {
  className?: string;
  colors?: [string, string, string];
}) {
  return (
    <div
      aria-hidden
      dir="ltr"
      className={cn("pointer-events-none overflow-hidden leading-none", className)}
    >
      <div className="relative h-full w-full">
        {LAYERS.map((l, i) => (
          <svg
            key={l.d}
            viewBox="0 0 2400 120"
            preserveAspectRatio="none"
            className="water-drift absolute bottom-0 left-0 h-full w-[200%] min-w-[1600px]"
            style={{
              animationDuration: l.s,
              animationDirection: l.back ? "reverse" : undefined,
              opacity: l.o,
            }}
          >
            <path d={l.d} fill={colors[i]} />
          </svg>
        ))}
      </div>
    </div>
  );
}
