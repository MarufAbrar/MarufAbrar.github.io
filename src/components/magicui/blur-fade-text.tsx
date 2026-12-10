import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  /** Kept for source compatibility; the CSS animation uses the props below. */
  variant?: unknown;
  duration?: number;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
}

const vars = ({
  delay,
  duration,
  yOffset,
  blur,
}: {
  delay: number;
  duration: number;
  yOffset: number;
  blur: string;
}) =>
  ({
    "--blur-fade-delay": `${delay}s`,
    "--blur-fade-duration": `${duration}s`,
    "--blur-fade-y": `${-yOffset}px`,
    "--blur-fade-blur": blur,
  }) as CSSProperties;

/**
 * Text version of <BlurFade>. It used to be Framer Motion, which meant the
 * hero copy shipped as `opacity: 0` and only became visible once JavaScript
 * hydrated — the LCP element was waiting on hydration. The same fade now runs
 * from CSS, so the text paints with the first paint.
 */
const BlurFadeText = ({
  text,
  className,
  duration = 0.4,
  characterDelay = 0.03,
  delay = 0,
  yOffset = 8,
  animateByCharacter = false,
}: BlurFadeTextProps) => {
  if (animateByCharacter) {
    return (
      <div className="flex">
        {Array.from(text).map((char, i) => (
          <span
            key={i}
            className={cn("blur-fade inline-block", className)}
            style={{
              ...vars({ delay: delay + i * characterDelay, duration, yOffset, blur: "8px" }),
              width: char.trim() === "" ? "0.2em" : "auto",
            }}
          >
            {char}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="flex">
      <span
        className={cn("blur-fade inline-block", className)}
        style={vars({ delay, duration, yOffset, blur: "8px" })}
      >
        {text}
      </span>
    </div>
  );
};

export default BlurFadeText;
