"use client";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      className="theme-switch"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <SunIcon className="hidden dark:block" size={18} aria-hidden="true" />
      <span className="absolute hidden dark:inline">
        <span className="sr-only">Switch to light mode</span>
      </span>
      <MoonIcon className="dark:hidden" size={18} aria-hidden="true" />
      <span className="absolute dark:hidden">
        <span className="sr-only">Switch to dark mode</span>
      </span>
    </button>
  );
}
