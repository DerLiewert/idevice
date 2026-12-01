"use client";
import { cn } from "@/shared/lib/utils";
import { useTheme } from "@teispace/next-themes";
import { MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";

export const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="bg-background h-6.5 w-14 rounded-[14px] shadow-[inset_0_1px_6px_0_rgba(0,0,0,0.35)]"></div>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      className={cn(
        "bg-background relative flex items-center gap-1.5 rounded-[14px] border p-px",
        "before:absolute before:top-[calc(50%)] before:right-px before:size-6 before:-translate-y-1/2 before:rounded-full",
        "before:bg-foreground before:transition-all! before:ease-in-out",
        "data-[theme=light]:before:right-full",
        "data-[theme=light]:before:translate-x-[calc(100%+1px)]",
        // "fixed top-0 right-0 z-999"
      )}
      data-theme={resolvedTheme}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span
        className={cn(
          "relative z-10 flex size-6 items-center justify-center rounded-full transition-opacity!",
          "[&_svg]:size-4.5 [&_svg_path]:transition-colors!",
          // isDark ? "opacity-70" : "opacity-100",
        )}
      >
        {/* <SunIcon color={isDark ? "var(--foreground)" : "var(--background)"} /> */}
        <SunIcon color={"var(--color-yellow-500)"} />
      </span>
      <span
        className={cn(
          "relative z-10 flex size-6 items-center justify-center rounded-full transition-opacity!",
          "color- [&_svg]:size-4.5 [&_svg_path]:transition-colors!",
          // isDark ? "opacity-100" : "opacity-70",
        )}
      >
        {/* <MoonIcon color={isDark ? "var(--background)" : "var(--foreground)"} /> */}
        <MoonIcon color={"var(--color-yellow-500)"} />
      </span>
    </button>
  );
};
