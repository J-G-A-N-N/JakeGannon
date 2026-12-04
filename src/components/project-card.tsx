import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn, withBasePath } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { Cog } from "lucide-react";

type LinkItem = { title?: string; type?: string; icon: React.ReactNode; href: string };

interface Props {
  title: string;
  href?: string;
  dates?: string;
  tags?: ReadonlyArray<string>;
  link?: string;
  image?: string;
  imageAlt?: string;
  description?: string;
  video?: string;
  links?: ReadonlyArray<LinkItem>;
  className?: string;
  slug?: string; // add optional slug from DATA
  objectPosition?: string; // optional CSS object-position for media crop
}
 

export function ProjectCard({
  title,
  href,
  dates,
  tags,
  link,
  image,
  imageAlt,
  description,
  video,
  links,
  className,
  slug,
  objectPosition,
}: Props) {
  const internalHref = slug ? `/projects/${slug}` : href || "#";
  const isClickable = Boolean(slug);
  
  const mediaContent = video ? (
    <video
      src={withBasePath(video)}
      poster={image ? withBasePath(image) : undefined}
      autoPlay
      loop
      muted
      playsInline
      className="pointer-events-none mx-auto h-40 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      style={objectPosition ? { objectPosition } : undefined}
    />
  ) : image ? (
    <Image
      src={withBasePath(image)}
      alt={imageAlt || title}
      width={500}
      height={300}
      loading="lazy"
      className="h-40 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      style={objectPosition ? { objectPosition } : undefined}
    />
  ) : (
    <div
      aria-hidden="true"
      className="relative flex h-40 w-full items-end overflow-hidden bg-gradient-to-br from-primary/10 via-background to-muted/60 p-4 transition-transform duration-500 group-hover:scale-[1.03]"
    >
      <div className="absolute -right-8 -top-10 size-40 rounded-full border border-primary/10" />
      <div className="absolute right-3 top-5 size-24 rounded-full border border-primary/10" />
      <div className="relative flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl border bg-background/80 shadow-sm">
          <Cog className="size-5 text-primary" />
        </span>
        <span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Selected work
          </span>
          <span className="block text-sm font-medium">{tags?.[0] ?? "Engineering"}</span>
        </span>
      </div>
    </div>
  );

  return (
    <Card
      className={
        "group flex flex-col overflow-hidden border hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ease-out h-full"
      }
    >
      {mediaContent && (isClickable ? (
        <Link href={internalHref} className={cn("block cursor-pointer overflow-hidden", className)}>
          {mediaContent}
        </Link>
      ) : (
        <div className={cn("block", className)}>{mediaContent}</div>
      ))}
      <CardHeader className="px-2">
        <div className="space-y-1">
          <CardTitle className="mt-1 text-base">
            {isClickable ? (
              <Link
                href={internalHref}
                className="group/link inline-flex items-start underline-offset-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring hover:underline transition-colors"
              >
                <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-[length:0%_2px] bg-left-bottom bg-no-repeat group-hover/link:bg-[length:100%_2px] motion-safe:transition-[background-size] duration-300">
                  {title}
                </span>
              </Link>
            ) : (
              <span className="inline-flex items-start">
                {title}
              </span>
            )}
          </CardTitle>
          {dates && <time className="font-sans text-xs">{dates}</time>}
          <div className="hidden font-sans text-xs underline print:visible">
            {link?.replace("https://", "").replace("www.", "").replace("/", "")}
          </div>
        </div>
      </CardHeader>
      <CardContent className="mt-auto flex flex-col px-2">
        {description && <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>}
        {tags && tags.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {tags?.map((tag) => (
              <Badge className="px-1 py-0 text-[10px]" variant="secondary" key={tag}>
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      {links && links.length > 0 && (
        <CardFooter className="gap-2 px-2 pb-2">
          {links?.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1 rounded-md bg-foreground text-background px-2 py-1.5 text-[11px] font-medium leading-none transition-colors hover:opacity-90"
            >
              {/* icon inherits currentColor (text) */}
              <span className="inline-flex items-center">{link.icon}</span>
              <span>{link.title ?? link.type}</span>
            </Link>
          ))}
        </CardFooter>
      )}
    </Card>
  );
}
