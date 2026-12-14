import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ModalProps = {
  onClose: () => void;
  children: ReactNode;
  size?: "md" | "lg" | "xl";
  className?: string;
  ariaLabel?: string;
};

const sizeMap = {
  md: "max-w-md",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
} as const;

export function Modal({
  onClose,
  children,
  size = "xl",
  className,
  ariaLabel = "Dialog",
}: ModalProps) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/45 p-0 backdrop-blur-sm animate-in fade-in duration-150 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "max-h-[92vh] w-full overflow-y-auto overscroll-contain rounded-t-3xl border border-border bg-background shadow-elevated animate-in zoom-in-95 slide-in-from-bottom-4 duration-200 sm:rounded-3xl",
          sizeMap[size],
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
