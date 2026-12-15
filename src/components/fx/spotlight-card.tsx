import { useRef, type HTMLAttributes, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Card whose border and surface light up under the cursor.
 * Glow follows the mouse via motion values (no re-renders).
 */
export function SpotlightCard({
  className,
  containerClassName,
  children,
  size = 320,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  size?: number;
  /** classes for the outer shell; `className` styles the content box (layout, padding). */
  containerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }

  const surface = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, var(--brand-soft), transparent 70%)`;
  const border = useMotionTemplate`radial-gradient(${size * 0.75}px circle at ${x}px ${y}px, var(--brand), transparent 70%)`;

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(-500);
        y.set(-500);
      }}
      className={cn(
        "group/spot relative h-full rounded-2xl border bg-card/60 backdrop-blur-sm",
        containerClassName,
      )}
      {...props}
    >
      {/* border glow: masked to the 1px ring */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background: border,
          padding: 1,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: surface }}
      />
      <div className={cn("relative h-full rounded-[inherit]", className)}>{children}</div>
    </div>
  );
}
