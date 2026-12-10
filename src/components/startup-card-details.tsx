import { Badge } from "@/components/ui/badge";
import {
  TechnologyGroups,
  type TechnologyGroup,
} from "@/components/technology-groups";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/**
 * Server-rendered body of an expanded startup card, so the copy stays out of
 * the client bundle.
 */
export function StartupDetails({
  name,
  href,
  category,
  role,
  description,
  technologies,
  technologyGroups,
}: {
  name: string;
  href?: string;
  category?: string;
  role?: string;
  description: string;
  technologies?: readonly string[];
  technologyGroups?: readonly TechnologyGroup[];
}) {
  return (
    <>
      {category && <p className="text-xs text-muted-foreground">{category}</p>}
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
      {role && (
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Role:</span> {role}
        </p>
      )}
      {technologyGroups && technologyGroups.length > 0 ? (
        <TechnologyGroups groups={technologyGroups} />
      ) : (
        technologies &&
        technologies.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {technologies.map((technology) => (
              <Badge
                key={technology}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {technology}
              </Badge>
            ))}
          </div>
        )
      )}
      {href && (
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label={`${name} website (opens in a new tab)`}
        >
          <Badge
            className="flex items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
            variant="default"
          >
            Website
            <ArrowUpRight className="h-3 w-3" aria-hidden />
          </Badge>
        </Link>
      )}
    </>
  );
}
