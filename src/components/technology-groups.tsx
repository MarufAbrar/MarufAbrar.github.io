import { Badge } from "@/components/ui/badge";

export type TechnologyGroup = {
  label: string;
  items: readonly string[];
  /** Optional clarification, e.g. who owns or maintained the technology. */
  note?: string;
};

/**
 * Renders a categorised technology stack with one labelled row per category.
 * Used by cards that carry `technologyGroups`; flat tag lists keep working elsewhere.
 */
export function TechnologyGroups({
  groups,
}: {
  groups: readonly TechnologyGroup[];
}) {
  return (
    <div className="flex flex-col gap-3">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-1">
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            {group.label}
          </span>
          <div className="flex flex-wrap gap-1">
            {group.items.map((item) => (
              <Badge
                key={item}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {item}
              </Badge>
            ))}
          </div>
          {group.note && (
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {group.note}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
