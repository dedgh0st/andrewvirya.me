"use client";

import { useEffect, useState } from "react";
import { formats, type Typeface, themes } from "./draw-card";

export const typefaces: Typeface[] = ["Editorial", "Modern", "Mono"];
const storageKey = "social-cards:preferences";

export function useCardPreferences() {
  const [format, setFormat] = useState<(typeof formats)[number]>(formats[1]);
  const [typeface, setTypeface] = useState<Typeface>("Editorial");
  const [theme, setTheme] = useState<(typeof themes)[number]>(themes[0]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      setFormat(
        formats.find(({ name }) => name === stored?.format) ?? formats[1],
      );
      setTypeface(
        typefaces.find((font) => font === stored?.typeface) ?? "Editorial",
      );
      setTheme(themes.find(({ name }) => name === stored?.theme) ?? themes[0]);
    } catch {
      // Editing still works when browser storage is blocked or invalid.
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ format: format.name, typeface, theme: theme.name }),
      );
    } catch {
      // Storage is optional. Keep the selection in memory.
    }
  }, [ready, format, typeface, theme]);

  function resetPreferences() {
    setFormat(formats[1]);
    setTypeface("Editorial");
    setTheme(themes[0]);
  }

  return {
    format,
    setFormat,
    typeface,
    setTypeface,
    theme,
    setTheme,
    resetPreferences,
  };
}
