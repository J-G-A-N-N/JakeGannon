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
    ? { title: project.title, description: project.description }
    : { title: "Project" };
}

export default function ProjectPage({ params }: ProjectParams) {
  const index = DATA.projects.findIndex((item) => item.slug === params.slug);
  if (index === -1) notFound();

  const project = DATA.projects[index];
  const previous = index > 0 ? DATA.projects[index - 1] : null;
  const next = index < DATA.projects.length - 1 ? DATA.projects[index + 1] : null;
  const { details } = project;
  const linkedin = DATA.contact.social.LinkedIn;

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-2xl flex-col space-y-8 pb-10">
      <Link
        href="/projects"
        className="w-fit text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        Back to projects
      </Link>

      <header className="space-y-4">
        {project.dates && (
          <time className="inline-flex w-fit rounded-full border bg-secondary/60 px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground">
            {project.dates}
          </time>
        )}
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="text-pretty text-muted-foreground sm:text-lg">
          {project.description}
        </p>
        <dl className="grid gap-3 pt-1 text-sm sm:grid-cols-2">
          {details.role && (
            <div className="rounded-xl border bg-card/70 p-3.5 shadow-sm">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Role</dt>
              <dd className="mt-1 font-medium">{details.role}</dd>
            </div>
          )}
          {details.team && (
            <div className="rounded-xl border bg-card/70 p-3.5 shadow-sm">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Team</dt>
              <dd className="mt-1 font-medium">{details.team}</dd>
            </div>
          )}
          {details.status && (
            <div className="rounded-xl border bg-card/70 p-3.5 shadow-sm">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Status</dt>
              <dd className="mt-1 font-medium">{details.status}</dd>
            </div>
          )}
        </dl>
      </header>

      {project.video && (
        <figure className="space-y-2">
          <video
            controls
            playsInline
            preload="metadata"
            poster={project.image ? withBasePath(project.image) : undefined}
            className="w-full rounded-xl border bg-black shadow-sm"
            aria-label={`${project.title} featured video`}
          >
            <source src={withBasePath(project.video)} type="video/mp4" />
            Your browser could not play the video. <a href={withBasePath(project.video)}>Open the clip</a>.
          </video>
          <figcaption className="text-xs text-muted-foreground">
            {project.imageCaption || "Select play to view the project footage."}
          </figcaption>
        </figure>
      )}

      {project.image && !project.video && (
        <figure className="space-y-2">
          <Image
            src={withBasePath(project.image)}
            alt={project.imageAlt}
            width={1200}
            height={740}
            className="h-auto w-full rounded-xl border shadow-sm"
            priority
          />
          {project.imageCaption && (
            <figcaption className="text-xs text-muted-foreground">
              {project.imageCaption}
            </figcaption>
          )}
        </figure>
      )}

      {details.stats && details.stats.length > 0 && (
        <section aria-label="At a glance" className="space-y-3">
          <h2 className="text-xl font-semibold">At a glance</h2>
          <dl className="grid gap-3 sm:grid-cols-2">
            {details.stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border bg-gradient-to-br from-card to-primary/5 p-4 shadow-sm">
                <dt className="text-xs font-medium text-muted-foreground">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight">{stat.value}</dd>
                {stat.note && (
                  <dd className="mt-1 text-xs text-muted-foreground">{stat.note}</dd>
                )}
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="space-y-7">
        {details.sections.map((section) => {
          const sectionImages = section.images?.length
            ? section.images
            : section.image
              ? [section.image]
              : [];

          return (
            <section key={section.heading} className="space-y-3">
              {sectionImages.length > 0 && (
                <div className={sectionImages.length > 1 ? "grid gap-4 sm:grid-cols-2" : "space-y-3"}>
                  {sectionImages.map((image) => (
                    <figure key={image.src} className="space-y-2">
                      <Image
                        src={withBasePath(image.src)}
                        alt={image.alt}
                        width={1200}
                        height={900}
                        className="h-auto w-full rounded-xl border shadow-sm"
                      />
                      {image.caption && (
                        <figcaption className="text-xs text-muted-foreground">
                          {image.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
              <h2 className="text-xl font-semibold">{section.heading}</h2>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {section.body}
              </p>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {details.gallery && details.gallery.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Gallery</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {details.gallery.map((item) => (
              <figure key={item.src} className="space-y-2 rounded-xl border bg-card/50 p-2 shadow-sm">
                <Image
                  src={withBasePath(item.src)}
                  alt={item.alt}
                  width={800}
                  height={600}
                  className="h-auto w-full rounded-lg"
                />
                {item.caption && (
                  <figcaption className="text-xs text-muted-foreground">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {details.takeaways && details.takeaways.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">Takeaways</h2>
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            {details.takeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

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

      {project.links.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {project.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 rounded-md bg-foreground px-3 py-2 text-xs font-medium text-background hover:opacity-90"
            >
              {link.icon}
              {link.title}
            </Link>
          ))}
        </div>
      )}

      <nav
        aria-label="More projects"
        className="grid gap-3 border-t pt-6 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="rounded-xl border bg-card/50 p-4 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-secondary/60"
          >
            <span className="block text-xs text-muted-foreground">Previous</span>
            {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="rounded-xl border bg-card/50 p-4 text-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:bg-secondary/60 sm:text-right"
          >
            <span className="block text-xs text-muted-foreground">Next</span>
            {next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>

      <p className="rounded-xl border bg-gradient-to-r from-card via-card to-primary/5 px-4 py-5 text-center text-sm text-muted-foreground shadow-sm">
        Want to talk about this work?{" "}
        <a
          href={linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4"
        >
          Connect on LinkedIn
        </a>
        .
      </p>
    </main>
  );
}
