"use client";

import { Button } from "@/components/ui/button";
import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import * as React from "react";

export const ModeToggle = React.forwardRef<HTMLButtonElement, React.ComponentProps<typeof Button>>(
  ({ className, ...props }, ref) => {
    const { resolvedTheme, setTheme } = useTheme();
    const isDark = resolvedTheme === "dark";

    const toggleTheme = React.useCallback(() => {
      setTheme(isDark ? "light" : "dark");
    }, [isDark, setTheme]);

    return (
      <Button
        {...props}
        ref={ref}
        variant="ghost"
        type="button"
        size="icon"
        className={"px-2 " + (className ?? "")}
        onClick={toggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      >
        <SunIcon className={`h-[1.2rem] w-[1.2rem] text-neutral-800 dark:text-neutral-200 ${isDark ? "hidden" : "block"}`} />
        <MoonIcon className={`h-[1.2rem] w-[1.2rem] text-neutral-800 dark:text-neutral-200 ${isDark ? "block" : "hidden"}`} />
      </Button>
    );
  }
);

ModeToggle.displayName = "ModeToggle";
