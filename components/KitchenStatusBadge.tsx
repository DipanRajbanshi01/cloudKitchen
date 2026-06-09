"use client";

import { useEffect, useState } from "react";
import { getKitchenStatus, type KitchenStatus } from "@/lib/hours";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/**
 * Live Open/Closed badge. Recomputes from config.hours every 60s.
 * Renders a neutral placeholder on first paint to avoid hydration mismatch,
 * then fills in on mount.
 */
export function KitchenStatusBadge({
  showHelper = true,
  className,
}: {
  showHelper?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<KitchenStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(getKitchenStatus());
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={cn("flex flex-col items-end gap-0.5", className)}>
      <Badge
        variant={status ? (status.open ? "open" : "closed") : "neutral"}
        className="gap-1.5"
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            status
              ? status.open
                ? "bg-white animate-pulse"
                : "bg-cream/70"
              : "bg-charcoal/30",
          )}
        />
        {status ? status.label : "Hours"}
      </Badge>
      {showHelper && status && (
        <span className="text-[10px] font-semibold text-charcoal/55">
          {status.helper}
        </span>
      )}
    </div>
  );
}
