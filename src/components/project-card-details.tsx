import { Badge } from "@/components/ui/badge";
import {
  TechnologyGroups,
  type TechnologyGroup,
} from "@/components/technology-groups";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Markdown from "react-markdown";

/**
 * Server-rendered body of an expanded project card. Keeping it out of the
 * client component means the markdown renderer and every description stay on
 * the build side instead of the homepage bundle.
 */
export function ProjectDetails({
  title,
  category,
  description,
  tags,
  technologyGroups,
  href,
  links,
}: {
  title: string;
  category: string;
  description: string;
  tags?: readonly string[];
  technologyGroups?: readonly TechnologyGroup[];
  href?: string;
  links?: readonly {
    icon?: React.ReactNode;
    type: string;
    href: string;
  }[];
}) {
  return (
    <>
      <p className="text-xs text-muted-foreground">{category}</p>
      <div className="text-xs prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
        <Markdown>{description}</Markdown>
      </div>
      {technologyGroups && technologyGroups.length > 0 ? (
        <TechnologyGroups groups={technologyGroups} />
      ) : (
        tags &&
        tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )
      )}
      {links && links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {links.map((link, idx) => (
            <Link
              href={link.href}
              key={idx}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label={`${link.type} — ${title} (opens in a new tab)`}
            >
              <Badge
                className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                variant="default"
              >
                {link.icon}
                {link.type}
                <ArrowUpRight className="h-3 w-3" aria-hidden />
              </Badge>
            </Link>
          ))}
        </div>
      )}
      {!links?.length && href && (
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Visit project website
        </Link>
      )}
    </>
  );
}
