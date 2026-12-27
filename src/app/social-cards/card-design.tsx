import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { themes } from "./draw-card";
import styles from "./editor.module.css";
import type { CardEditor } from "./use-card-editor";
import { typefaces } from "./use-card-preferences";

export function CardDesign({
  typeface,
  setTypeface,
  theme,
  setTheme,
}: CardEditor["preferences"]) {
  return (
    <div className="grid gap-4 border-t pt-4">
      <fieldset>
        <legend>Typography</legend>
        <div className={styles.types}>
          {typefaces.map((font) => (
            <Button
              variant="outline"
              className="min-w-0 h-9 flex-1 px-1"
              type="button"
              key={font}
              aria-pressed={font === typeface}
              onClick={() => setTypeface(font)}
            >
              <span aria-hidden="true">Aa</span> {font}
            </Button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Background</legend>
        <div className={styles.swatches}>
          {themes.map((t) => (
            <button
              type="button"
              key={t.name}
              title={t.name}
              aria-label={t.name}
              aria-pressed={theme === t}
              onClick={() => setTheme(t)}
            >
              <span style={{ backgroundColor: t.background, color: t.ink }}>
                {theme === t && (
                  <CheckIcon aria-hidden="true" size={16} strokeWidth={2.5} />
                )}
              </span>
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
