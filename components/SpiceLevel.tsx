import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

const LABELS = ["Mild", "Mild", "Medium", "Hot"] as const;

/**
 * Renders 0–3 chili (khursani) flames. Level 0 renders nothing.
 */
export function SpiceLevel({
  level,
  className,
}: {
  level: 0 | 1 | 2 | 3;
  className?: string;
}) {
  if (level === 0) return null;
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Spice level: ${LABELS[level]}`}
      title={LABELS[level]}
    >
      {Array.from({ length: level }).map((_, i) => (
        <Flame
          key={i}
          className="h-3.5 w-3.5 fill-tomato text-tomato"
          strokeWidth={1.5}
        />
      ))}
    </span>
  );
}
