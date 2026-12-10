/* eslint-disable @next/next/no-img-element */
"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export type CardImage = {
  src: string;
  width?: number;
  height?: number;
  srcSet?: string;
};

export type CardMedia = {
  image?: CardImage;
  video?: string;
};

function ProjectImage({ image }: { image: CardImage }) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return <div className="w-full h-48 bg-muted" />;
  }

  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? "(min-width: 672px) 400px, 100vw" : undefined}
      width={image.width}
      height={image.height}
      alt=""
      loading="lazy"
      decoding="async"
      className="w-full h-48 object-cover"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  media?: CardMedia;
  /** Pre-rendered on the server, so the details never ship as client code. */
  details: ReactNode;
  className?: string;
}

export function ProjectCard({ title, media, details, className }: Props) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const titleId = useId();

  const mediaNode = media?.video ? (
    <video
      src={media.video}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      className="w-full h-48 object-cover"
    />
  ) : media?.image ? (
    <ProjectImage image={media.image} />
  ) : (
    <div className="w-full h-48 bg-muted" />
  );

  return (
    <article
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden transition-all duration-200",
        expanded ? "ring-2 ring-muted" : "hover:ring-2 hover:ring-muted",
        className
      )}
      onClick={() => {
        if (expanded) setExpanded(false);
      }}
    >
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={(event) => {
          event.stopPropagation();
          setExpanded((current) => !current);
        }}
        className="group flex w-full flex-col text-left cursor-pointer bg-transparent hover:bg-muted/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {mediaNode}
        <div className="flex items-start justify-between gap-3 p-6">
          <span id={titleId} className="font-semibold leading-snug">
            {title}
          </span>
          <span className="flex items-center gap-1 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground">
            <span className="sr-only">
              {expanded ? "Hide details" : "Show details"}
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-300",
                expanded && "rotate-180"
              )}
              aria-hidden
            />
          </span>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="details"
            id={panelId}
            role="region"
            aria-labelledby={titleId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div
              className="px-6 pb-6 flex flex-col gap-3"
              // Following a link inside the panel must not collapse the card.
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("a")) {
                  event.stopPropagation();
                }
              }}
            >
              {details}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
