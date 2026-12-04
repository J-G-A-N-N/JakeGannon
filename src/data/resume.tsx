import { Icons } from "@/components/icons";
import { FileTextIcon, FolderKanbanIcon, HomeIcon, ImagesIcon } from "lucide-react";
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
  image?: ProjectImage; // optional image shown above this section
  images?: ProjectImage[]; // optional group of related images shown above this section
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
  thumbnail?: ProjectImage; // optional listing thumbnail, separate from the project-page hero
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
        "Analyzed a drilled 4130 Formula SAE brake rotor against the team’s slotted cast-iron baseline, then documented why manufacturing trials led the team to retain cast iron.",
      technologies: ["ANSYS", "Brake Thermal Analysis", "SolidWorks", "Manufacturing"],
      links: [],
      image: "/projects/brake-rotor-thermal-analysis/rotor-assembly-cast-iron.png",
      imageAlt: "CAD rendering of a slotted cast-iron brake rotor assembly with its hub and caliper",
      imageCaption: "The slotted cast-iron rotor assembly used as the team's established baseline.",
      details: {
        status: "Cast-iron rotors retained after drilled-batch post-processing issues",
        stats: [
          { label: "4130 steel (drilled)", value: "1.28 lb", note: "binder-reported peak 565.13°F" },
          { label: "Cast iron (slotted)", value: "1.35 lb", note: "binder-reported peak 596°F" },
        ],
        role: "Controls & Ergonomics Lead, Formula SAE UConn",
        sections: [
          {
            heading: "Rotor assembly and baseline",
            body: "The slotted cast-iron rotor assembly shown above is the team's established baseline. It was the configuration retained after manufacturing trials with the drilled rotor design.",
          },
          {
            heading: "4130 drilled rotor design",
            image: {
              src: "/projects/brake-rotor-thermal-analysis/rotor-design-4130-drilled.png",
              alt: "CAD rendering of a drilled 4130 steel brake rotor and hub assembly",
              caption: "Drilled 4130 rotor concept shown with its hub and mounting assembly.",
            },
            body: "The proposed 4130 steel rotor uses a drilled face and a lightweight hub assembly. The design was evaluated against the existing slotted cast-iron rotor for mass, thermal response, braking use, and manufacturability.",
          },
          {
            heading: "Thermal analysis and track data",
            image: {
              src: "/projects/brake-temperature-trace.png",
              alt: "Brake temperature telemetry plot with front-left and rear-left channels",
              caption: "Supplied brake-temperature telemetry. The plot labels its channels but does not show measurement units.",
            },
            body: "A transient thermal workflow estimated rotor heating through an autocross braking cycle. Vehicle speed change and drag informed time-stepped brake energy and rotor heat-flux inputs; speed-dependent convection and radiation modeled cooling. The resulting temperature field then informed a static structural case with force applied at the pad contact regions.",
          },
          {
            heading: "Rotor design comparison",
            body: "The supplied design binder reports a 1.28 lb drilled 4130 steel rotor compared with a 1.35 lb slotted cast-iron rotor. It records simulated peak temperatures of 565.13°F for 4130 steel and 596°F for cast iron. These are binder-reported simulation values, not direct readings from the telemetry plot.",
          },
          {
            heading: "Manufacturing handoff",
            body: "The drilled rotor geometry was prepared in SolidWorks for the team's manufacturing process. Testing exposed post-processing problems that ruined the batch of drilled rotors, so the team stayed with the cast-iron rotors used previously.",
          },
          {
            heading: "4130 drilled vs. cast-iron slotted matrix",
            image: {
              src: "/projects/brake-rotor-thermal-analysis/4130-drilled-vs-cast-iron-slotted.png",
              alt: "Comparison matrix for 4130 drilled steel and cast-iron slotted brake rotors",
              caption: "Side-by-side matrix comparing the two rotor options across thermal, material, durability, machining, and use-case criteria.",
            },
            body: "The matrix summarizes the design tradeoffs that informed the choice. The drilled 4130 option is lighter, while the slotted cast-iron rotor remained the team's choice after the manufacturing trial.",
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
        "Redesigned and installed lighter rear-wing trusses for a customer’s 718 Cayman GT4 Clubsport, tucking their preferred wing element inside the rules envelope on a two-day race-week deadline.",
      technologies: ["SolidWorks", "1/8 in Aluminum", "Plasma Cutting", "Motorsports Packaging"],
      links: [],
      image: "/projects/718-cayman-wing-truss/installed-wing-hero.jpg",
      imageAlt: "New aluminum trusses supporting the rear wing on a yellow 718 Cayman GT4 Clubsport",
      imageCaption: "Installed trusses move the customer’s chosen wing element farther into the car; cable tensioners support high-speed rigidity.",
      details: {
        status: "Designed, fabricated, and installed before race week",
        stats: [
          { label: "Truss weight reduction", value: "6 lb" },
          { label: "Design-to-install deadline", value: "2 days", note: "Before Watkins Glen race week" },
          { label: "Material and mount stack", value: "1/8 in aluminum", note: "Stacked with a smaller block to retain the original 0.250 in mounting thickness" },
        ],
        role: "Race Engineer / Technician, Speed Sport Tuning",
        sections: [
          {
            heading: "Challenge",
            body: "A customer’s rear-wing element was too large for the car under the applicable rules. The goal was to preserve the element the customer wanted, move it farther into the 718 Cayman GT4 Clubsport, and complete the design, fabrication, and installation within two days before race week at Watkins Glen.",
          },
          {
            heading: "Design for fit and weight",
            body: "I redesigned the trusses in SolidWorks around the car’s existing mounting interface. Readily available 1/8 in aluminum plate, stacked with a smaller block, reduced material while maintaining the original 0.250 in mounting thickness.",
          },
          {
            heading: "Rapid fabrication",
            body: "The truss profiles were plasma cut and needed little post-processing, making the short design-to-install schedule achievable. The supplied PDF views show the truss geometry and flat profile used to communicate the design.",
          },
          {
            heading: "Race-week outcome",
            body: "The installed design tucked the customer’s wing element within the applicable rules envelope and reduced truss weight by 6 lb. Cable tensioners were needed to maintain rigidity at high speed while retaining the weight savings and rule-compliant fit.",
          },
        ],
        gallery: [
          {
            src: "/projects/718-cayman-wing-truss/installed-wing-full.jpg",
            alt: "Full view of the rear wing and aluminum trusses installed on the yellow Cayman",
            caption: "Full installed view of the revised supports, wing element, and cable tensioners.",
          },
          {
            src: "/projects/718-cayman-wing-truss/wing-truss-assembly-view.png",
            alt: "Isometric drawing view of the rear-wing truss profile and mounting pattern",
            caption: "Isometric view rendered from the supplied rear-wing assembly PDF.",
          },
          {
            src: "/projects/718-cayman-wing-truss/wing-truss-flat-layout.png",
            alt: "Flat layout drawing of the rear-wing truss profile",
            caption: "Flat profile view rendered from the supplied rear-wing layout PDF.",
          },
        ],
      },
    },
    {
      slug: "formula-sae-driver-interface",
      title: "Formula SAE Driver Interface",
      href: "#",
      dates: "2024 - 2026",
      active: true,
      description:
        "Developed UConn Formula SAE driver controls across steering, pedals, seat fit, paddle shifting, and a custom display, balancing packaging, ergonomics, and design requirements.",
      technologies: ["Steering Rack", "Pedal Assembly", "Carbon Fiber", "Topology Optimization", "ANSYS FEA", "Paddle Shifting", "Dashboard Electronics", "CAN Bus"],
      links: [],
      thumbnail: {
        src: "/projects/driver-interface/static-tech-84.jpg",
        alt: "UConn Formula SAE cockpit showing the steering wheel, dashboard display, and driver controls",
      },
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
            heading: "Steering assembly overview",
            image: {
              src: "/projects/driver-interface/steering-assembly.jpg",
              alt: "CAD assembly of the Formula SAE steering wheel, steering column, rack, and supports",
              caption: "Overall steering assembly CAD showing the wheel, column, and rack packaging.",
            },
            body: "The steering assembly connects driver input at the wheel to the rack through a supported steering column. The layout packages the wheel and column around the driver while keeping the wheel-mounted shift controls within reach. The team binder records a steering-wheel diameter increase from 9.99 in to 10.50 in and a calculated driver input-force reduction from 17.65 lbf to 16.54 lbf.",
          },
          {
            heading: "Steering rack, pinion, and suspension linkage",
            images: [
              {
                src: "/projects/driver-interface/rack-support-layout.jpg",
                alt: "Annotated CAD rack assembly showing suspension linkage and a rounded aluminum center housing with bushings",
                caption: "Annotated rack layout: suspension linkage and the rounded aluminum housing with bushings that center the rack.",
              },
              {
                src: "/projects/driver-interface/rack-front-teeth.jpg",
                alt: "Front CAD view of the steering rack teeth and center pinion",
                caption: "Front view showing the rack teeth and central pinion interface.",
              },
              {
                src: "/projects/driver-interface/rack-front-housing.jpg",
                alt: "Front CAD view of the steering rack with central housing and supports",
                caption: "Front view of the rack housing, supports, and linkage interfaces.",
              },
            ],
            body: "The rack-and-pinion converts steering-column rotation into side-to-side rack travel. In this layout, the pinion engages teeth along the rack near its center; the rounded aluminum housing and bushings locate and support the rack, while the end linkages transfer rack movement to the suspension. The CAD views document the support and packaging arrangement.",
          },
          {
            heading: "Throttle pedal",
            images: [
              {
                src: "/projects/driver-interface/throttle-pedal-boundary-conditions.png",
                alt: "ANSYS static structural setup for the throttle pedal, showing fixed supports and applied loads",
                caption: "Boundary conditions show fixed base supports, a 50 lbf pedal input, and additional linkage loads.",
              },
              {
                src: "/projects/driver-interface/throttle-pedal-safety-factor.png",
                alt: "ANSYS safety-factor result for the throttle pedal assembly",
                caption: "Throttle pedal static safety-factor plot; the provided result reports a 1.6886 minimum.",
              },
              {
                src: "/projects/driver-interface/throttle-pedal-mesh.png",
                alt: "Finite-element mesh for the throttle pedal assembly",
                caption: "Mesh view documenting the structural model around the pedal and its interfaces.",
              },
              {
                src: "/projects/driver-interface/throttle-pedal-neck-safety-factor.png",
                alt: "ANSYS safety-factor result for the throttle pedal neck",
                caption: "Neck-specific safety-factor plot; the provided result also reports a 1.6886 minimum.",
              },
            ],
            body: "The throttle pedal uses an aluminum base and neck. Its static structural setup fixes the base mounting points and applies the pedal and linkage loads shown in the analysis: 50 lbf at the pedal, plus 32.963 lbf and 25 lbf at other interfaces. The meshed model and safety-factor plots document how the design was evaluated; the supplied plots report a minimum factor of safety of 1.6886.",
          },
          {
            heading: "Brake pedal",
            images: [
              {
                src: "/projects/driver-interface/brake-pedal-neck-analysis.png",
                alt: "ANSYS safety-factor and deformation results for the brake pedal neck",
                caption: "Brake pedal neck results at a 500 lbf load: minimum safety factor 2.232 and maximum deformation 0.0050718 in.",
              },
              {
                src: "/projects/driver-interface/brake-pedal-base-safety-factor.png",
                alt: "ANSYS safety-factor result for the brake pedal base",
                caption: "Brake pedal base safety-factor plot; the provided result reports a 3.8108 minimum.",
              },
            ],
            body: "The aluminum brake pedal was evaluated at a 500 lbf load. The neck weighs 0.40 lb, with 0.07 lb (14.9%) saved against the comparison design; its analysis reports a minimum safety factor of 2.232 and a maximum deformation of 0.0050718 in. The base weighs 0.35 lb, saving 0.27 lb (56.5%), and its safety-factor plot reports a 3.8108 minimum.",
            bullets: [
              "The master cylinders are mounted vertically to fit the package.",
              "The brake and throttle pedal faces use seven-layer carbon-fiber laminates for stiffness and to limit side-to-side foot movement; heel cups use seven layers over a Soric core for heel support.",
              "An aluminum right-angle brake-line fitting connects to flexible lines in place of the previous banjo fitting.",
            ],
          },
          {
            heading: "Pedal plate",
            image: {
              src: "/projects/driver-interface/pedal-plate-topology-analysis.png",
              alt: "Topology-optimized pedal plate with finite-element stress and safety-factor plots",
              caption: "Topology-optimized plate geometry with von Mises stress and safety-factor results; the reported minimum factor of safety is 1.8144.",
            },
            body: "Topology optimization shaped the pedal plate into an open rib network, reducing material in lower-priority regions while retaining primary load paths between the mounting points and pedal interfaces. The resulting geometry was checked with static structural analysis. The supplied plots report 224.26 MPa maximum von Mises stress and a minimum factor of safety of 1.8144 under the documented load cases. The plate weighs 1.08 lb, saving 1.88 lb (57.4%) against the comparison design.",
          },
          {
            heading: "Seat and harness integration",
            image: {
              src: "/projects/driver-interface/carbon-seat-harness.jpg",
              alt: "Carbon-fiber seat installed in the Formula SAE cockpit with harness pass-throughs and mounting supports",
              caption: "Cockpit seat and the binder’s documented layup, mounting, harness, and weight details.",
            },
            body: "The carbon-fiber seat was laid up over an MDF mold and attaches at three points using rivet nuts and tabs. Cutouts let the six-point harness pass through the seat and mount to the frame. The seat and connected supports weigh 4.3 lb, and the design binder notes positive driver feedback on the fit.",
          },
          {
            heading: "Paddle shifting and half-shift control",
            image: {
              src: "/projects/driver-interface/paddle-shift-system.jpg",
              alt: "Annotated paddle-shift system diagram and carbon-fiber handle with a half-shift button",
              caption: "Shift-system flow diagram and the carbon-fiber handle, 3D-printed lever, and half-shift-to-neutral button.",
            },
            body: "The steering-wheel paddles send electrical requests to the ECU, which commands two lightweight four-port solenoids. A regulator supplies air from the bottle to pneumatic cylinders that actuate the transmission linkage. The half-shift button is epoxied into the carbon-fiber handle to select neutral; the lever is 3D printed, and the tabs include weight-saving cutouts.",
          },
          {
            heading: "Dashboard controls and display electronics",
            image: {
              src: "/projects/driver-interface/dashboard-and-display.jpg",
              alt: "Annotated dashboard layout with driver controls, LCD, warning indicators, and the display PCB",
              caption: "Dashboard control layout paired with front and rear views of the custom display PCB.",
            },
            body: "The dashboard combines engine controls, driver feedback, and a custom display system. Its four-layer PCB is built around an STM32F303RET6 microcontroller, reads data from the Syvecs S8 ECU over CAN bus, and drives a Crystalfontz CFA634 20-by-4-character LCD.",
            bullets: [
              "Engine-enable switch primes the fuel pump and initializes the ECU; the ignition button closes the starter relay to crank the engine.",
              "An LED bar displays engine speed, the gear-position display indicates the selected gear, and coolant and oil warning lights illuminate at set values independently of the LCD.",
              "The LCD displays engine-sensor data, with dashboard buttons used to navigate its interface. The dash kill switch cuts power to the fuel pump, coils, and injectors.",
            ],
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
      image: "/projects/leonardo-drs-facility.jpg",
      imageAlt: "Exterior view of a Leonardo DRS facility.",
      imageCaption: "Company facility exterior, included for context.",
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
        "Selected Porsche race-car service work—from a high-revving LS3 Cayman and a ground-up 992.1 Cup-car build to engine and composite repairs—alongside IGT race support at Watkins Glen.",
      technologies: ["Porsche Cup Cars", "Engine & Vehicle Service", "Race Support", "Composite Repair", "Packaging"],
      links: [],
      image: "",
      imageAlt: "",
      imageCaption: "Pit-wall view during an IGT race at Watkins Glen. Select play to watch the supplied race footage.",
      video: "/projects/motorsports-race-support/watkins-glen-pit-wall.mp4",
      details: {
        stats: [
          { label: "Customer cars supported", value: "40+" },
        ],
        role: "Race Engineer / Technician, Speed Sport Tuning",
        sections: [
          {
            heading: "Green Cayman: LS3 integration",
            image: {
              src: "/projects/motorsports-race-support/green-cayman-engine-bay.jpg",
              alt: "Green Cayman with carbon-fiber bodywork and the LS3 engine package visible behind the cabin",
              caption: "Carbon bodywork, engine packaging, and the 8-into-1 exhaust on the green Cayman.",
            },
            body: "This Cayman combined a 9,000 rpm LS3 built for 700 hp and 600 lb-ft of torque with carbon-fiber body panels and an 8-into-1 header. I helped with engine-management work around cooling and oiling, packaging and tucking wiring, and related integration tasks.",
          },
          {
            heading: "Silver 992.1: ground-up Cup-car build",
            image: {
              src: "/projects/motorsports-race-support/silver-992-ground-up-build.jpg",
              alt: "Silver Porsche 992.1 on a lift with rear bodywork removed during the build",
              caption: "Silver 992.1 during the ground-up Cup-car rebuild after overseas shipping.",
            },
            body: "The silver 992.1 arrived from overseas disassembled for shipping and needed a full rebuild. I worked through the process of bringing a new Cup car together from the ground up, gaining a close look at how the major systems and components come together.",
          },
          {
            heading: "718 Cayman GT4 Clubsport: engine replacement",
            image: {
              src: "/projects/motorsports-race-support/718-engine-replacement.jpg",
              alt: "Technician working beneath a Porsche on a service lift",
              caption: "Underside service access during work on the customer 718 Cayman GT4 Clubsport.",
            },
            body: "I helped replace the engine in a customer’s 718 Cayman GT4 Clubsport after oiling issues. The service photo shows underside access during the workshop work.",
          },
          {
            heading: "992.1: rear-wing repair",
            image: {
              src: "/projects/motorsports-race-support/composite-repair-detail.jpg",
              alt: "Close-up of a damaged composite panel and exposed edge beside a pink Porsche",
              caption: "Separate composite-panel detail from the shop; it does not show the 992.1 rear-wing repair described here.",
            },
            body: "After debris from another car struck a 992.1’s rear wing while it avoided a crash, the wing broke apart. I re-skinned and stitched the structure back together. This specific repair is not shown in the supplied photos.",
          },
          {
            heading: "1-of-5 ANDIAL Edition GT3 Cup: full refresh",
            image: {
              src: "/projects/motorsports-race-support/andial-gt3-cup-refresh.jpg",
              alt: "Red Coca-Cola-liveried Porsche 911 GT3 Cup car in the shop",
              caption: "The 1-of-5 ANDIAL Edition Porsche GT3 Cup before its historic-race refresh and service.",
            },
            body: "My personal favorite was a full refresh and service on one of five ANDIAL Edition Porsche GT3 Cup cars ahead of a historic race. It remains one of the best-sounding cars I have worked on.",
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
    { href: "/gallery", icon: ImagesIcon, label: "Gallery" },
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
