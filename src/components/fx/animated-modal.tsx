import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/* Animated modal in the spirit of Aceternity's: provider + body + content + footer. */

type ModalCtx = { open: boolean; setOpen: (v: boolean) => void };
const Ctx = createContext<ModalCtx | null>(null);

export function useModal() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useModal must be used inside <Modal>");
  return ctx;
}

export function Modal({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  children: ReactNode;
}) {
  return <Ctx.Provider value={{ open, setOpen: onOpenChange }}>{children}</Ctx.Provider>;
}

export function ModalBody({
  children,
  className,
  layoutId,
  label,
}: {
  children: ReactNode;
  className?: string;
  layoutId?: string;
  label: string;
}) {
  const { open, setOpen } = useModal();
  const panel = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    requestAnimationFrame(() => panel.current?.focus());
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open, close]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8">
          <motion.div
            className="absolute inset-0 bg-background/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            layoutId={layoutId}
            initial={layoutId ? undefined : { opacity: 0, scale: 0.6, rotateX: 40, y: 40 }}
            animate={layoutId ? undefined : { opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={layoutId ? undefined : { opacity: 0, scale: 0.85, rotateX: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className={cn(
              "relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border bg-card shadow-2xl outline-none",
              className,
            )}
            style={{ perspective: 800 }}
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 z-20 grid size-9 place-items-center rounded-full border bg-background/80 text-muted-foreground backdrop-blur transition hover:rotate-90 hover:text-foreground"
            >
              <X className="size-4" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function ModalContent({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex-1 overflow-y-auto p-6 sm:p-8", className)}>{children}</div>;
}

export function ModalFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap justify-end gap-2 border-t bg-muted/40 p-4", className)}>
      {children}
    </div>
  );
}
