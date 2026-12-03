import { DATA } from "@/data/resume";
import { withBasePath } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type ProjectParams = { params: { slug: string } };

export function generateStaticParams() {
  return DATA.projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectParams) {
  const project = DATA.projects.find((item) => item.slug === params.slug);

  return project
    ? { title: `${project.title} | Jake Gannon`, description: project.description }
    : { title: "Project | Jake Gannon" };
}

export default function ProjectPage({ params }: ProjectParams) {
  const project = DATA.projects.find((item) => item.slug === params.slug);

  if (!project) notFound();

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-2xl flex-col space-y-8 pb-10">
      <Link
        href="/projects"
        className="w-fit text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        Back to projects
      </Link>

      <header className="space-y-3">
        <time className="text-sm text-muted-foreground">{project.dates}</time>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-pretty text-muted-foreground sm:text-lg">
          {project.description}
        </p>
        {project.details.role && (
          <p className="text-sm">
            <span className="font-semibold">Role:</span> {project.details.role}
          </p>
        )}
      </header>

      {project.image && (
        <figure className="space-y-2">
          <Image
            src={withBasePath(project.image)}
            alt={project.imageAlt}
            width={1200}
            height={740}
            className="h-auto w-full rounded-lg border"
            priority
          />
          {project.imageCaption && (
            <figcaption className="text-xs text-muted-foreground">
              {project.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="space-y-7">
        {project.details.sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="text-xl font-semibold">{section.heading}</h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {section.body}
            </p>
            {section.bullets.length > 0 && (
              <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 border-t pt-4">
        {project.technologies.map((tag) => (
          <span
            className="rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>
    </main>
  );
}
