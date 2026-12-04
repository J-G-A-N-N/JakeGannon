import { Icons } from "@/components/icons";
import { FileTextIcon, FolderKanbanIcon, HomeIcon } from "lucide-react";
import type { ReactNode } from "react";


/* ------------------------------------------------------------------ *
 *  PROJECT TYPES
 *  Every field marked "?" is optional: leave it out and that part of
 *  the project page simply does not appear. See CONTENT_GUIDE.md for
 *  a copy-paste template.
 * ------------------------------------------------------------------ */
export interface ProjectSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ProjectLink {
  title: string;
  href: string;
  icon: ReactNode;
}

export interface ProjectStat {
  label: string; // e.g. "Rotor weight"
  value: string; // e.g. "1.28 lb"
  note?: string; // e.g. "vs 1.35 lb cast iron"
}

export interface ProjectImage {
  src: string; // e.g. "/projects/my-photo.jpg"
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string; // unique, lowercase, dashes. Becomes /projects/<slug>
  title: string;
  href: string;
  dates: string;
  active: boolean;
  description: string; // one or two sentences for the project card
  technologies: string[];
  links: ProjectLink[];
  image: string; // card + page hero image ("" for none)
  imageAlt: string;
  imageCaption: string;
  video?: string;
  details: {
    role: string;
    team?: string; // e.g. "Solo" or "4-person subteam"
    status?: string; // e.g. "Completed", "In progress"
    stats?: ProjectStat[]; // "At a glance" numbers
    sections: ProjectSection[];
    gallery?: ProjectImage[]; // extra photos / CAD / plots
    takeaways?: string[]; // what you learned / would do next
  };
}

const GITHUB_PAGES_BASE = process.env.NODE_ENV === "production" ? "/JakeGannon" : "";

const PROJECTS: Project[] = [
    {
      slug: "yamaha-r6-engine-rebuild",
      title: "Yamaha R6 Engine Rebuild After Oil-Pump Failure",
      href: "#",
      dates: "",
      active: true,
      description:
        "Rebuilt a 2008 Yamaha R6 engine after oil-pump failure led to rod knock and a spun rod bearing. The project follows the damage inspection, bearing-clearance check, valvetrain work, reassembly, and supplied break-in clip.",
      technologies: ["2008 Yamaha YZF-R6", "Engine Rebuild", "Bearing Inspection", "Valvetrain"],
      links: [
        {
          title: "2008 Yamaha manual catalog",
          href: "https://www.yamahapubs.com/home/search?category_id=3&year=2008",
          icon: <FileTextIcon className="size-3.5" />,
        },
      ],
      image: "/projects/r6-engine-rebuild/reassembled-r6-engine.jpg",
      imageAlt: "2008 Yamaha R6 engine during final assembly on the workbench",
      imageCaption: "The engine nearing final assembly; the supplied break-in clip is the featured project media.",
      video: "/projects/r6-engine-rebuild/rebuilt-r6-break-in.mp4",
      details: {
        role: "Engine rebuild",
        team: "UConn Formula SAE",
        status: "Rebuilt; break-in clip supplied",
        stats: [
          { label: "Engine", value: "2008 Yamaha R6" },
          { label: "Failure", value: "Oil-pump failure", note: "Rod knock and a spun rod bearing" },
          { label: "Documented work", value: "Inspection to reassembly", note: "Five photos plus break-in footage" },
        ],
        sections: [
          {
            heading: "Failure and teardown",
            body: "An oil-pump failure was followed by rod knock and a spun rod bearing. The teardown photos capture bearing debris and the damaged rod-and-crank assembly, establishing why the engine needed a full internal inspection before it could go back together.",
          },
          {
            heading: "Bearing measurement and repair",
            body: "The Plastigage photo shows a connecting-rod big-end clearance check at the crankshaft pin. On the 2008 YZF-R6, bearing selection depends on the measured clearance and the original rod, cap, and bearing positions; the supplied photo documents the measurement setup, not a final recorded value. The correct 2008 factory service manual should govern clearance limits, bearing selection, and fastener procedures.",
          },
          {
            heading: "Valvetrain service and reassembly",
            body: "The valvetrain components were laid out for cleaning and inspection before the engine was closed up. A careful refresh also checks the oil pump and oil passages for the cause of the lubrication loss and debris, inspects affected surfaces and related parts, then reassembles and verifies valve timing and clearances to the matching service-manual specifications.",
          },
          {
            heading: "Break-in and verification",
            body: "The supplied clip is labeled as motor break-in and leads the project page. After an internal engine repair, first-start checks should follow the model-specific Yamaha procedure and include verifying oil supply, checking for leaks or abnormal noise, and completing the prescribed run-in before returning the car to service.",
          },
        ],
        gallery: [
          {
            src: "/projects/r6-engine-rebuild/pump-failure-bearing-fragments.jpg",
            alt: "Metal fragments documented during teardown after the oil-pump failure",
            caption: "Failure evidence from teardown: fragments associated with the oil-pump failure were saved and documented before cleaning and inspection.",
          },
          {
            src: "/projects/r6-engine-rebuild/spun-rod-bearing-damage.jpg",
            alt: "Spun rod-bearing shells and crankshaft assembly laid out for inspection",
            caption: "The spun rod bearing separated into damaged shell sections. The rod and crank surfaces were inspected before replacement-part selection.",
          },
          {
            src: "/projects/r6-engine-rebuild/crank-clearance-plastigage.jpg",
            alt: "Plastigage placed on a Yamaha R6 crankshaft pin for a bearing-clearance check",
            caption: "Plastigage records the big-end bearing-clearance check. The image shows the setup, not a legible final reading.",
          },
          {
            src: "/projects/r6-engine-rebuild/valvetrain-cleaning-inspection.jpg",
            alt: "R6 valves, retainers, buckets, and shims organized on a towel during cleaning and inspection",
            caption: "Valvetrain parts sorted on the bench for cleaning and inspection before cylinder-head reassembly.",
          },
          {
            src: "/projects/r6-engine-rebuild/reassembled-r6-engine.jpg",
            alt: "Yamaha R6 engine being assembled on a workbench",
            caption: "Final assembly on the bench, bringing the refreshed engine back together after internal inspection and cleaning.",
          },
        ],
        takeaways: [
          "A lubrication failure requires tracing the oil-supply fault and checking the full circuit for debris, not just replacing the visibly damaged bearing.",
          "Keep each connecting rod, cap, and bearing position identified through teardown so measured clearances can be matched to the correct parts.",
          "Use the exact 2008 YZF-R6 factory service manual for clearance limits, bearing selection, torque values, timing, and first-start procedures.",
        ],
      },
    },
    {
      slug: "brake-rotor-thermal-analysis",
      title: "Brake Rotor Thermal Analysis & Manufacturing",
      href: "#",
      dates: "2025 - 2026",
      active: true,
      description:
        "Built a transient thermal and structural analysis workflow for Formula SAE brake rotors, then carried the drilled design toward manufacturing.",
      technologies: ["ANSYS", "Brake Thermal Analysis", "SolidWorks", "Manufacturing"],
      links: [],
      image: "/projects/brake-temperature-trace.png",
      imageAlt: "Brake temperature telemetry plot with front-left and rear-left channels",
      imageCaption: "Supplied brake-temperature telemetry. The plot labels its channels but does not show the measurement units.",
      details: {
        status: "Analysis complete; drilled design carried toward manufacturing",
        stats: [
          { label: "4130 steel (drilled)", value: "1.28 lb", note: "binder-reported peak 565.13°F" },
          { label: "Cast iron (slotted)", value: "1.35 lb", note: "binder-reported peak 596°F" },
        ],
        role: "Controls & Ergonomics Lead, Formula SAE UConn",
        sections: [
          {
            heading: "Engineering question",
            body: "Estimate how an autocross braking cycle heats the rotor, then check whether candidate rotor designs can withstand pad loading at the modeled peak temperature.",
            bullets: [],
          },
          {
            heading: "Analysis workflow",
            body: "Calculated time-stepped brake energy from vehicle speed change and drag, converted it into rotor heat-flux inputs, and modeled cooling with speed-dependent convection and radiation. The transient thermal result fed a static structural case with force applied at the pad contact regions.",
            bullets: [],
          },
          {
            heading: "Design comparison",
            body: "The supplied design binder reports a 1.28 lb drilled 4130 steel rotor compared with a 1.35 lb slotted cast-iron rotor. It records simulated peak temperatures of 565.13°F for 4130 steel and 596°F for cast iron. These are binder-reported simulation values, not readings from the telemetry plot above.",
            bullets: [],
          },
          {
            heading: "Manufacturing handoff",
            body: "Prepared the drilled rotor geometry in SolidWorks for the team's manufacturing process. The project record connects the analysis, CAD design, and track-temperature evidence in one place.",
            bullets: [],
          },
        ],
      },
    },
    {
      slug: "718-cayman-rear-wing-truss",
      title: "718 Cayman GT4 Clubsport Rear-Wing Truss",
      href: "#",
      dates: "2026",
      active: true,
      description:
        "Redesigned a customer's rear-wing trusses to move the preferred wing element inside the car's rule envelope while reducing truss weight by 6 lb.",
      technologies: ["SolidWorks", "Motorsports", "Packaging", "Weight Reduction"],
      links: [],
      image: "",
      imageAlt: "",
      imageCaption: "",
      details: {
        status: "Completed",
        stats: [{ label: "Truss weight reduction", value: "6 lb" }],
        role: "Race Engineer / Technician, Speed Sport Tuning",
        sections: [
          {
            heading: "Challenge",
            body: "A customer had selected a rear-wing element that was too large for the Porsche 718 Cayman GT4 Clubsport within the applicable rules. The goal was to retain the element while creating a legal installation on the car.",
            bullets: [],
          },
          {
            heading: "Redesign",
            body: "Redesigned the wing trusses in CAD and tucked the element farther into the car to satisfy the packaging constraint without changing the customer's preferred wing element.",
            bullets: [],
          },
          {
            heading: "Outcome",
            body: "The redesigned trusses were 6 lb lighter than the original truss arrangement and let the customer keep the wing element within the car's rule envelope.",
            bullets: [],
          },
        ],
      },
    },
    {
      slug: "formula-sae-driver-interface",
      title: "Formula SAE Driver Interface & Steering",
      href: "#",
      dates: "2024 - 2026",
      active: true,
      description:
        "Developed driver-interface components for UConn Formula SAE, with work across cockpit fit, steering, pedals, braking, and manufacturability.",
      technologies: ["Driver Ergonomics", "Steering", "Brake Systems", "CAD & Testing"],
      links: [],
      image: "",
      imageAlt: "",
      imageCaption: "",
      details: {
        stats: [
          { label: "System weight", value: "34 lb", note: "35 lb target" },
          { label: "Driver input force", value: "-6.6%", note: "17.65 to 16.54 lbf" },
          { label: "Steering wheel diameter", value: "10.50 in", note: "up from 9.99 in" },
        ],
        role: "Controls & Ergonomics Lead (2024 - 2025); Formula SAE President (2025 - Present)",
        sections: [
          {
            heading: "Design priorities",
            body: "The cockpit needed to fit drivers with different dimensions while keeping steering and pedal inputs comfortable, responsive, and repeatable. Work covered seating position, line of sight, steering-column packaging, pedal travel, braking, and driver controls.",
            bullets: [],
          },
          {
            heading: "Engineering work",
            body: "Used CAD, driver fit checks, steering and pedal force calculations, and a steering-angle test fixture built from aluminum T-slot framing, cut steel, and 3D-printed jigs. The design binder also documents a throttle-pedal redesign informed by failure analysis and measured driver forces.",
            bullets: [],
          },
          {
            heading: "Documented results",
            body: "The 2026 driver-interface binder records a 34 lb system weight against a 35 lb target. It also records a steering-wheel diameter increase from 9.99 in to 10.50 in and a calculated driver input force decrease from 17.65 lbf to 16.54 lbf, a 6.6% reduction. These are team-binder results for the documented system.",
            bullets: [],
          },
        ],
      },
    },
    {
      slug: "manufacturing-process-improvement",
      title: "Manufacturing & Process Improvement",
      href: "#",
      dates: "2025",
      active: true,
      description:
        "Improved assembly instructions and prototyped 3D-printed fixtures with engineering and manufacturing teams at Leonardo DRS.",
      technologies: ["Manufacturing", "3D Printing", "Work Instructions", "Prototyping"],
      links: [],
      image: "",
      imageAlt: "",
      imageCaption: "",
      details: {
        role: "Manufacturing Intern, Leonardo DRS",
        sections: [
          {
            heading: "Work",
            body: "Worked with engineering and manufacturing teams to revise assembly instructions and build 3D-printed fixtures for production tasks.",
            bullets: [],
          },
          {
            heading: "Purpose",
            body: "The instruction updates and fixtures aimed to reduce production time and the resources required to complete assembly work.",
            bullets: [],
          },
        ],
      },
    },
    {
      slug: "motorsports-race-support",
      title: "Motorsports Service & Race Support",
      href: "#",
      dates: "2024 - 2026",
      active: true,
      description:
        "Serviced Porsche Cayman and GT3 race cars and supported more than 40 customer cars through track days and race weeks.",
      technologies: ["Race Support", "Vehicle Service", "Fabrication", "Troubleshooting"],
      links: [],
      image: "",
      imageAlt: "",
      imageCaption: "",
      details: {
        stats: [{ label: "Customer cars supported", value: "40+" }],
        role: "Race Engineer / Technician, Speed Sport Tuning",
        sections: [
          {
            heading: "Race and track support",
            body: "Prepared Porsche Cayman and GT3 cars for track days and race weeks, prototyped customer components, rebuilt cars, and assisted with engine, transmission, fuse-box, and suspension work.",
            bullets: [],
          },
          {
            heading: "Customer operations",
            body: "Supported more than 40 customer cars while coordinating hands-on work around event schedules and vehicle reliability needs.",
            bullets: [],
          },
        ],
      },
    },
  ];

/**
 * Personal site content lives here so it can be updated without editing page layouts.
 * Add project images to /public/projects and use paths such as "/projects/part.jpg".
 */
export const DATA = {
  name: "Jake Gannon",
  initials: "JG",
  url: "https://j-g-a-n-n.github.io/JakeGannon",
  location: "Connecticut, USA",
  locationLink: "https://maps.google.com/?q=Connecticut",
  description:
    "Mechanical engineering student at UConn, Formula SAE team president, and hands-on builder interested in vehicle design, manufacturing, and motorsports.",
  summary:
    "I’m a **Mechanical Engineering student at the University of Connecticut**, graduating in May 2027. I currently serve as **President of Formula SAE UConn**, coordinating a 200+ member student engineering team and supporting the design, preparation, and testing of our race cars. My experience spans vehicle systems, manufacturing, motorsports, and practical problem-solving. I enjoy taking an idea from CAD through fabrication, testing, and refinement.",
  avatarUrl: `${GITHUB_PAGES_BASE}/jake-gannon-profile.jpg`,
  skills: [
    "SolidWorks",
    "Creo Parametric",
    "AutoCAD",
    "Fusion 360",
    "ANSYS",
    "Race Studio 3",
    "Cosworth Pi Tool",
    "Manual & CNC Machining",
    "TIG/MIG Welding",
    "Carbon Fiber & Fiberglass",
    "Sensor Calibration",
    "Python (basic)",
    "MATLAB (basic)",
    "Excel",
    "Deltek Costpoint/MES",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects", icon: FolderKanbanIcon, label: "Projects" },
    { href: "/resume", icon: FileTextIcon, label: "Resume" },
  ],
  contact: {
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/J-G-A-N-N",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/jake-gannon-uconn/",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: "Formula SAE UConn",
      href: "https://www.uconnformulasae.com/",
      badges: ["Leadership", "Vehicle Design"],
      location: "Storrs, CT",
      title: "President (2025 - Present); Controls & Ergonomics Lead (2024 - 2025)",
      logoUrl: `${GITHUB_PAGES_BASE}/logos/uconn-formula-sae.png`,
      start: "2023",
      end: "Present",
      description:
        "Joined Formula SAE UConn as a team member in 2023, became Controls & Ergonomics Lead in 2024, and became President in 2025. I lead a 15-student leadership team supporting 13 subsystems and more than 200 active members, coordinate a $100K+ annual budget and 50+ industry sponsors, work with university administration, and guide team culture and communication. My controls work included steering, braking, driver interface, vehicle testing, and custom carbon fiber components.",
    },
    {
      company: "Speed Sport Tuning - Racing / Competition Department",
      href: "https://speedsporttuning.com/",
      badges: ["Motorsports", "Fabrication"],
      location: "Danbury, CT",
      title: "Race Engineer / Technician",
      logoUrl: `${GITHUB_PAGES_BASE}/logos/speedsport-tuning.png`,
      start: "May 2026",
      end: "August 2026",
      description:
        "Serviced Porsche Cayman and GT3 race cars and supported more than 40 customer cars during track days and race weeks. Prototyped customer components, rebuilt cars, and helped with engine and transmission swaps, fuse boxes, and suspension work.",
    },
    {
      company: "Leonardo DRS - Naval Power Systems",
      href: "https://www.leonardodrs.com/",
      badges: ["Manufacturing", "Process Improvement"],
      location: "Danbury, CT",
      title: "Manufacturing Intern",
      logoUrl: `${GITHUB_PAGES_BASE}/logos/leonardo-drs.png`,
      start: "June 2025",
      end: "August 2025",
      description:
        "Worked with engineering and manufacturing teams on products supporting customers including the U.S. Navy and Honeywell. Improved assembly instructions and built 3D-printed fixtures to reduce resources and production time.",
    },
    {
      company: "K1 Speed",
      href: "https://www.k1speed.com/",
      badges: ["Customer Operations", "Mechanics"],
      location: "Mount Kisco, NY",
      title: "Track Operator & Mechanic",
      logoUrl: `${GITHUB_PAGES_BASE}/logos/k1-speed.png`,
      start: "June 2024",
      end: "June 2025",
      description:
        "Operated customer races with a focus on driver safety, diagnosed and repaired go-karts, and instructed customers in advanced driving technique.",
    },
  ],
  education: [
    {
      school: "University of Connecticut",
      href: "https://uconn.edu",
      degree: "B.S. in Engineering, Mechanical Engineering | GPA: 3.4",
      logoUrl: `${GITHUB_PAGES_BASE}/logos/uconn-seal.png`,
      start: "2023",
      end: "May 2027",
    },
  ],
  projects: PROJECTS,
} as const;
