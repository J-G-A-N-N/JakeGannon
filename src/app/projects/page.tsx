import { DATA } from "@/data/resume";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";

export const metadata = {
  title: "Projects",
  description: "Projects by Jake Gannon",
};

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsPage() {
  return (
    // Added negative top margin to slightly pull the page title upward (reducing excess space from global body padding)
    <main className="flex flex-col min-h-[100dvh] space-y-10 pb-8 max-w-2xl mx-auto w-full -mt-8 sm:-mt-8">
      <section>
        <div className="space-y-4 text-center">
          <BlurFade delay={0}>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Projects</h1>
          </BlurFade>
          <BlurFade delay={0.1}>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Selected hands-on work across vehicle design, manufacturing, and motorsports.
            </p>
          </BlurFade>
        </div>
      </section>
      <section>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 2 + id * 0.05}
            >
              <ProjectCard
                slug={project.slug}
                href={project.href}
                key={project.title}
                title={project.title}
                dates={project.dates}
                tags={project.technologies}
                image={project.thumbnail?.src || project.image}
                imageAlt={project.thumbnail?.alt || project.imageAlt}
                description={project.description}
                video={"video" in project ? (project as any).video : undefined}
                links={project.links}
              />
            </BlurFade>
          ))}
        </div>
      </section>
    </main>
  );
}
