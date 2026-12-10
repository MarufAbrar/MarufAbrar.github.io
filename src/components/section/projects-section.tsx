import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { ProjectDetails } from "@/components/project-card-details";
import { DATA } from "@/data/resume";
import { resolveImage } from "@/lib/images";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Projects</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Selected Projects</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              Platforms, backends, and digital products built for
              government, education, finance, healthcare, and
              marketplaces.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto items-start">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
            >
              <ProjectCard
                title={project.title}
                media={{
                  image: resolveImage(project.image),
                  video: project.video || undefined,
                }}
                details={
                  <ProjectDetails
                    title={project.title}
                    category={project.category}
                    description={project.description}
                    tags={project.technologies}
                    technologyGroups={
                      "technologyGroups" in project
                        ? project.technologyGroups
                        : undefined
                    }
                    links={project.links}
                    href={project.href}
                  />
                }
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
