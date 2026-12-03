import { Icons } from "@/components/icons";
import { FileTextIcon, FolderKanbanIcon, HomeIcon } from "lucide-react";

const GITHUB_PAGES_BASE = process.env.NODE_ENV === "production" ? "/JakeGannon" : "";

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
  avatarUrl: `${GITHUB_PAGES_BASE}/jake-gannon.jpg`,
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
    },
  },
  work: [
    {
      company: "Formula SAE UConn",
      href: "https://www.uconnformulasae.com/",
      badges: ["Leadership", "Vehicle Design"],
      location: "Storrs, CT",
      title: "President (2025 - Present); Controls & Ergonomics Lead (2024 - 2025)",
      logoUrl: "",
      start: "2024",
      end: "Present",
      description:
        "Lead a 15-student leadership team supporting 13 subsystems and more than 200 active members. Coordinate a $100K+ annual budget and 50+ industry sponsors, work with university administration, and lead team culture and communication. Previously led controls and ergonomics work, including steering, braking, driver interface, vehicle testing, and custom carbon fiber components.",
    },
    {
      company: "Speed Sport Tuning - Racing / Competition Department",
      href: "https://speedsporttuning.com/",
      badges: ["Motorsports", "Fabrication"],
      location: "Danbury, CT",
      title: "Race Engineer / Technician",
      logoUrl: "",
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
      logoUrl: "",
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
      logoUrl: "",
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
      logoUrl: "",
      start: "2023",
      end: "May 2027",
    },
  ],
  projects: [
    {
      title: "Formula SAE Vehicle Systems",
      href: "https://www.uconnformulasae.com/",
      dates: "2024 - Present",
      active: true,
      description:
        "Designed and helped manufacture steering, braking, and driver-interface components for UConn Formula SAE. Work includes a custom carbon fiber molded seat, an ergonomically designed steering wheel, brake rotor comparisons, and improvements to the steering rack and column.",
      technologies: ["SolidWorks", "Vehicle Testing", "Fabrication", "Team Leadership"],
      links: [],
      image: "",
    },
    {
      title: "Manufacturing & Process Improvement",
      href: "#",
      dates: "2025",
      active: true,
      description:
        "Collaborated with engineering and manufacturing teams at Leonardo DRS. Reworked assembly instructions for production staff and prototyped 3D-printed fixtures for multiple applications.",
      technologies: ["Manufacturing", "3D Printing", "Work Instructions", "Prototyping"],
      links: [],
      image: "",
    },
    {
      title: "Motorsports Service & Race Support",
      href: "#",
      dates: "2024 - 2026",
      active: true,
      description:
        "Supported Porsche Cayman and GT3 race cars, helped prepare more than 40 customer cars for track days and race weeks, and prototyped components for customer race cars.",
      technologies: ["Race Engineering", "Vehicle Service", "Fabrication", "Troubleshooting"],
      links: [],
      image: "",
    },
  ],
} as const;

