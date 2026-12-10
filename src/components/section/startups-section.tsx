import BlurFade from "@/components/magicui/blur-fade";
import { StartupCard } from "@/components/startup-card";
import { StartupDetails } from "@/components/startup-card-details";
import type { TechnologyGroup } from "@/components/technology-groups";
import { DATA } from "@/data/resume";
import { resolveImage } from "@/lib/images";

const BLUR_FADE_DELAY = 0.04;

/**
 * Startups only carry the fields that exist in the data file, so the optional
 * ones are typed here and rendered only when present.
 */
type StartupEntry = {
  name: string;
  href: string;
  description: string;
  image?: string;
  category?: string;
  role?: string;
  technologies?: readonly string[];
  technologyGroups?: readonly TechnologyGroup[];
};

export default function StartupsSection() {
  return (
    <section id="startups">
      <div className="flex min-h-0 flex-col gap-y-6">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <h2 className="text-xl font-bold">Startups</h2>
        </BlurFade>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 items-start">
          {DATA.startups.map((entry, id) => {
            const startup = entry as StartupEntry;
            return (
              <BlurFade key={startup.name} delay={BLUR_FADE_DELAY * 6 + id * 0.05}>
                <StartupCard
                  name={startup.name}
                  image={resolveImage(startup.image)?.src}
                  details={
                    <StartupDetails
                      name={startup.name}
                      href={startup.href || undefined}
                      description={startup.description}
                      category={startup.category}
                      role={startup.role}
                      technologies={startup.technologies}
                      technologyGroups={startup.technologyGroups}
                    />
                  }
                />
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
