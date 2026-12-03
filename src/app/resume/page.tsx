import { DATA } from "@/data/resume";
import { Badge } from "@/components/ui/badge";

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-10">
      <header className="space-y-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Resume</h1>
        <p className="text-muted-foreground">A concise overview of my education and experience.</p>
      </header>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Experience</h2>
        {DATA.work.map((role) => (
          <article key={role.company} className="space-y-1 border-b pb-4">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="font-semibold">{role.company}</h3>
              <span className="text-sm text-muted-foreground">{role.start} - {role.end}</span>
            </div>
            <p className="text-sm">{role.title} · {role.location}</p>
            <p className="text-sm text-muted-foreground">{role.description}</p>
          </article>
        ))}
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Education</h2>
        {DATA.education.map((school) => (
          <article key={school.school} className="flex flex-wrap justify-between gap-2">
            <div>
              <h3 className="font-semibold">{school.school}</h3>
              <p className="text-sm text-muted-foreground">{school.degree}</p>
            </div>
            <span className="text-sm text-muted-foreground">{school.start} - {school.end}</span>
          </article>
        ))}
      </section>
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Technical Skills</h2>
        <div className="flex flex-wrap gap-2">{DATA.skills.map((skill) => <Badge key={skill}>{skill}</Badge>)}</div>
      </section>
    </main>
  );
}

