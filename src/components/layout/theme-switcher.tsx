"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import InteractiveMotion from "@/components/interactive-motion";
import { Button } from "@/components/ui/button";

export default function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  const next = dark ? "light" : "dark";
  return (
    <InteractiveMotion>
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label={`Switch to ${next} mode`}
        title={`Switch to ${next} mode`}
        onClick={() => setTheme(next)}
        aria-pressed={dark}
      >
        <SunIcon className="hidden size-4 dark:block" aria-hidden="true" />
        <MoonIcon className="size-4 dark:hidden" aria-hidden="true" />
      </Button>
    </InteractiveMotion>
  );
}
