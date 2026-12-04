# Content guide: editing the site without touching layout code

Everything you will normally change lives in **`src/data/resume.tsx`**.
Photos go in **`public/projects/`**.

## Add a project page

1. Put photos or plots in `public/projects/` (compress to under about 1 MB each).
2. Copy the block below into the `PROJECTS` list in `src/data/resume.tsx`.
3. Commit to `main`. GitHub Actions rebuilds the site, and the page appears at
   `/projects/<slug>` and on the Projects grid automatically.

Every line marked optional can be deleted; that part of the page then disappears.

```tsx
{
  slug: "my-project-name",              // unique, lowercase, dashes only
  title: "My Project Title",
  href: "#",
  dates: "2026",
  active: true,
  description: "One or two sentences shown on the project card.",
  technologies: ["SolidWorks", "ANSYS"],
  links: [],                            // e.g. { title: "Report", href: "https://...", icon: <Icons.globe className="size-3" /> }
  image: "/projects/my-photo.jpg",      // "" for no hero image
  imageAlt: "What the photo shows",
  imageCaption: "Optional caption",
  details: {
    role: "Your role",
    team: "Solo / 5-person subteam",    // optional
    status: "Completed",                // optional
    stats: [                            // optional "At a glance" boxes
      { label: "Weight", value: "34 lb", note: "35 lb target" },
    ],
    sections: [
      { heading: "Problem", body: "What needed solving and why." },
      { heading: "Approach", body: "What you did and how.", bullets: ["Optional", "bullet list"] },
      { heading: "Results", body: "What happened. Use numbers you can back up." },
    ],
    gallery: [                          // optional extra images
      { src: "/projects/cad-view.png", alt: "CAD view", caption: "Optional" },
    ],
    takeaways: ["What you learned", "What you would do next"],   // optional
  },
},
```

Project order in the list is the order shown on the site, and the Previous /
Next buttons at the bottom of each page follow the same order.

## Other common edits

| To change | Edit |
| --- | --- |
| Intro, About text | `description`, `summary` at the top of `DATA` |
| LinkedIn / GitHub links | `contact.social` |
| Jobs and education | `work`, `education` |
| Skills badges | `skills` |
| Headshot | replace `public/jake-gannon.jpg` |

Writing tip: state numbers exactly as your sources report them, and say when a
figure is a simulation result versus a measurement.
