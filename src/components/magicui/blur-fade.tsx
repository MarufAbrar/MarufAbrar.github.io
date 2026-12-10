import { cn } from "@/lib/utils";
import type { CSSProperties, ReactNode } from "react";

interface BlurFadeProps {
  children: ReactNode;
  className?: string;
  /** Kept for source compatibility; the CSS animation uses the props below. */
  variant?: unknown;
  duration?: number;
  delay?: number;
  yOffset?: number;
  /** Kept for source compatibility; the fade always plays on mount. */
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

/**
 * Reveal-on-mount wrapper. This used to be a client Framer Motion component
 * wrapping nearly every block on every page; the same fade + blur + offset is
 * now a single CSS animation, so the markup stays on the server and no
 * hydration or observers are needed for it.
 */
const BlurFade = ({
  children,
  className,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  blur = "6px",
}: BlurFadeProps) => {
  return (
    <div
      className={cn("blur-fade", className)}
      style={
        {
          "--blur-fade-delay": `${0.04 + delay}s`,
          "--blur-fade-duration": `${duration}s`,
          "--blur-fade-y": `${-yOffset}px`,
          "--blur-fade-blur": blur,
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
};

export default BlurFade;
