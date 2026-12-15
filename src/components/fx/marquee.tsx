import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Infinite horizontal scroller. Content is duplicated for a seamless loop. */
export function Marquee({
  children,
  reverse,
  duration = 40,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div
      className={cn("group/mq flex overflow-hidden mask-fade-x", className)}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
    >
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1}
          className={cn(
            "flex shrink-0 animate-marquee items-center gap-4 pr-4 group-hover/mq:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
