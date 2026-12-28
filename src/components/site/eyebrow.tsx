import { cn } from "@/lib/utils";

/** Small brand eyebrow: a tracked label (blue on light, gold on dark bands). */
export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "onDark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block font-sans text-xs font-medium uppercase tracking-[0.2em] rtl:text-[0.95rem] rtl:font-semibold",
        tone === "onDark" ? "text-gold" : "text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}
