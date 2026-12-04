import Image from "next/image";
import { withBasePath } from "@/lib/utils";

export const metadata = {
  title: "Gallery",
  description: "Formula SAE team, car, and event moments from Jake Gannon's portfolio.",
};

const photos = [
  {
    src: "/gallery/01-ct16-unveiling.jpg",
    width: 2000,
    height: 1333,
    title: "CT-16 unveiling",
    description: "Introducing the CT-16 with the UConn Formula SAE team at Gampel Pavilion.",
    alt: "UConn Formula SAE team and CT-16 race car at the Gampel Pavilion unveiling",
  },
  {
    src: "/gallery/02-ct17-ic.jpg",
    width: 2000,
    height: 1331,
    title: "CT-17 IC",
    description: "The internal-combustion car at the track, ready for another day of development.",
    alt: "UConn Formula SAE CT-17 internal-combustion race car parked at the track",
  },
  {
    src: "/gallery/03-ct16-aero-work.jpg",
    width: 2000,
    height: 1333,
    title: "Working on the CT-16 IC aero",
    description: "Hands-on event work fitting and refining the CT-16 internal-combustion car's aero package.",
    alt: "Team member working on the CT-16 at a Formula SAE event",
  },
  {
    src: "/gallery/04-in-car-footage-review.jpg",
    width: 2000,
    height: 1333,
    title: "Watching footage in the IC",
    description: "Reviewing in-car footage with teammates to understand the driver's view and the car's behavior.",
    alt: "Formula SAE teammates reviewing footage with the driver seated in the car",
  },
  {
    src: "/gallery/05-fox61-interview.jpg",
    width: 1020,
    height: 674,
    title: "Fall 2026 FOX61 interview",
    description: "Sharing the UConn Formula SAE program during a fall 2026 FOX61 interview.",
    alt: "FOX61 camera crew interviewing a UConn Formula SAE team member beside a race car",
  },
  {
    src: "/gallery/06-manchester-mazda-visit.jpg",
    width: 1020,
    height: 675,
    title: "Manchester Mazda sponsor visit",
    description: "Meeting with the Manchester Mazda team and recognizing their support of Formula SAE.",
    alt: "UConn Formula SAE team visiting a sponsor with two race cars on display",
  },
  {
    src: "/gallery/07-ct17-ic-awards-team.jpg",
    width: 1800,
    height: 1200,
    title: "CT-17 IC post-awards team photo",
    description: "The team and CT-17 IC together after the event awards.",
    alt: "Formula SAE team gathered around the CT-17 IC after awards at sunset",
  },
  {
    src: "/gallery/08-trumpf-visit.jpg",
    width: 1018,
    height: 519,
    title: "TRUMPF tube and tab cutting visit",
    description: "Seeing tube and tab cutting and coping processes at TRUMPF and how they support chassis fabrication.",
    alt: "TRUMPF staff showing UConn Formula SAE students manufacturing equipment",
  },
  {
    src: "/gallery/09-ic-roller-video.jpg",
    width: 835,
    height: 1251,
    title: "Driving the IC during a roller video",
    description: "Driving the internal-combustion car during a rolling shoot as the team documents the run.",
    alt: "Two UConn Formula SAE cars driving together during a rolling video shoot",
  },
  {
    src: "/gallery/10-pitt-shootout-second-place.jpg",
    width: 1019,
    height: 675,
    title: "Second place at the 2026 Pitt Shootout",
    description: "Celebrating a second-place finish with the IC car at the 2026 Pitt Shootout.",
    alt: "UConn Formula SAE teammates gathered with the IC car after the Pitt Shootout",
  },
  {
    src: "/gallery/11-driver-delivery-scooter.jpg",
    width: 1004,
    height: 1255,
    title: "Delivering a driver",
    description: "The team's most reliable vehicle in action: getting a driver where they need to be.",
    alt: "Two Formula SAE teammates riding the team's blue scooter at the track",
  },
  {
    src: "/gallery/12-ev-and-ic-at-pitt.jpg",
    width: 1020,
    height: 533,
    title: "EV and IC at Pitt Shootout",
    description: "UConn's electric and internal-combustion cars together at the Pitt Shootout.",
    alt: "UConn Formula SAE electric and internal-combustion cars lined up at Pitt Shootout",
  },
  {
    src: "/gallery/13-ct17ev-team.jpg",
    width: 1020,
    height: 532,
    title: "CT-17 EV team photo",
    description: "CT-17 EV and the team outside the shop.",
    alt: "UConn Formula SAE team standing with the CT-17 electric race car outside the shop",
  },
  {
    src: "/gallery/14-pitt-race-remembrance.jpg",
    width: 1024,
    height: 680,
    title: "Pitt Race remembrance",
    description: "A remembrance post from Pitt Race, preserving a moment from the event with both cars.",
    alt: "Two UConn Formula SAE cars at Pitt Race beneath the event water tower",
  },
  {
    src: "/gallery/15-suspension-tuning.jpg",
    width: 729,
    height: 628,
    title: "Suspension tuning",
    description: "Making suspension adjustments with teammates during event setup and tuning.",
    alt: "UConn Formula SAE teammates adjusting the race car suspension at the track",
  },
  {
    src: "/gallery/16-driving-the-ev.jpg",
    width: 1172,
    height: 934,
    title: "Driving the EV",
    description: "Getting ready to drive the electric car during event testing.",
    alt: "Driver seated and suited up in the UConn Formula SAE electric car",
  },
  {
    src: "/gallery/17-driver-interface-layout.jpg",
    width: 844,
    height: 1128,
    title: "Driver interface layout",
    description: "A cockpit view of the steering assembly, dash display, and driver-control layout.",
    alt: "Formula SAE cockpit with steering rack assembly, dashboard, and driver controls",
  },
];

export default function GalleryPage() {
  return (
    <main className="mx-auto -mt-8 w-full max-w-6xl space-y-10 pb-24 sm:-mt-10">
      <header className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          On the team, at the track, in the shop
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Gallery</h1>
        <p className="text-muted-foreground">
          A collection of Formula SAE builds, event weekends, team milestones, and the work behind each car.
        </p>
      </header>

      <section aria-label="Formula SAE photo gallery" className="columns-1 gap-x-5 sm:columns-2 xl:columns-3">
        {photos.map((photo) => (
          <figure
            key={photo.src}
            className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border bg-card shadow-sm"
          >
            <Image
              src={withBasePath(photo.src)}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1280px) 31vw, (min-width: 640px) 47vw, 100vw"
              loading="lazy"
              className="block h-auto w-full"
            />
            <figcaption className="space-y-1 p-4">
              <h2 className="font-semibold leading-snug">{photo.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{photo.description}</p>
            </figcaption>
          </figure>
        ))}
      </section>
    </main>
  );
}
