"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import { RichText } from "@/components/rich-text";

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
}
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const isSvg = React.useMemo(() => logoUrl?.toLowerCase().endsWith(".svg"), [logoUrl]);
  const isFormulaSae = logoUrl?.includes("uconn-formula-sae");
  const logoBackground = isFormulaSae
    ? "bg-[#0b1b3c] dark:bg-[#0b1b3c]"
    : logoUrl?.includes("speedsport-tuning")
      ? "bg-black dark:bg-black"
      : logoUrl?.includes("leonardo-drs")
        ? "bg-[#e7002c] dark:bg-[#e7002c]"
        : "bg-white dark:bg-white";

  const header = (
    <CardHeader>
      <div className="flex items-center justify-between gap-x-2 text-base">
        <h3 className="inline-flex items-center justify-center font-semibold leading-none text-xs sm:text-sm">
          {title}
          {badges && (
            <span className="inline-flex gap-x-1">
              {badges.map((badge, index) => (
                <Badge
                  variant="secondary"
                  className="align-middle text-xs"
                  key={index}
                >
                  {badge}
                </Badge>
              ))}
            </span>
          )}
          {description && (
            <ChevronRightIcon
              className={cn(
                "size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
                isExpanded ? "rotate-90" : "rotate-0"
              )}
            />
          )}
        </h3>
        <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right">
          {period}
        </div>
      </div>
      {subtitle && <div className="font-sans text-xs">{subtitle}</div>}
    </CardHeader>
  );

  return (
    <Card className="flex">
      <div className="flex-none">
        <Avatar className={cn("size-12 m-auto rounded-lg border-0", logoBackground)}>
          <AvatarImage
            src={logoUrl}
            alt={altText}
            className={cn("object-cover object-center", isFormulaSae && "object-contain", isSvg && "object-contain p-1.5")}
          />
          <AvatarFallback>{altText[0]}</AvatarFallback>
        </Avatar>
      </div>
      <div className="flex-grow ml-4 items-center flex-col group">
        {description ? (
          <div
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onClick={() => setIsExpanded(!isExpanded)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsExpanded(!isExpanded);
              }
            }}
          >
            {header}
          </div>
        ) : (
          <Link href={href || "#"} className="block cursor-pointer">
            {header}
          </Link>
        )}
        {description && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isExpanded ? 1 : 0,
              height: isExpanded ? "auto" : 0,
            }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-2 px-6 pb-2 text-xs sm:text-sm text-muted-foreground"
          >
            <RichText
              text={description}
              linkClassName="font-medium text-foreground underline underline-offset-2 hover:opacity-80"
            />
          </motion.div>
        )}
      </div>
    </Card>
  );
};
