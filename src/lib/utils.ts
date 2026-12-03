import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function withBasePath(src: string) {
  return src.startsWith("/") && process.env.NODE_ENV === "production"
    ? `/JakeGannon${src}`
    : src;
}
