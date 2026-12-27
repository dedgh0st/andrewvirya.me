import {
  ArrowRightIcon,
  RectangleVerticalIcon,
  SmartphoneIcon,
  SquareIcon,
} from "lucide-react";
import { useEffect } from "react";
import { drawCard, formats } from "./draw-card";
import styles from "./editor.module.css";
import type { CardEditor } from "./use-card-editor";

const formatIcons = [SmartphoneIcon, RectangleVerticalIcon, SquareIcon];

type Props = CardEditor["preview"] & { preferences: CardEditor["preferences"] };
export function CardPreview({
  canvas,
  preview,
  image,
  fit,
  empty,
  exportError,
  showExample,
  useExample,
  busy,
  exampleImage,
  preferences,
}: Props) {
  const { format, setFormat, typeface, theme } = preferences;
  useEffect(() => {
    const target = canvas.current;
    if (!target || target.height !== format.height) return;
    const paint = () =>
      drawCard(target, preview, image, { fit, typeface, theme });
    paint();
    let current = true;
    document.fonts.ready.then(() => {
      if (current) paint();
    });
    return () => {
      current = false;
    };
  }, [canvas, preview, image, fit, typeface, theme, format]);

  return (
    <div className={styles.preview} id="preview">
      <fieldset className={styles.formats} aria-label="Instagram format">
        {formats.map((option, index) => {
          const Icon = formatIcons[index];
          return (
            <button
              key={option.name}
              type="button"
              aria-pressed={option === format}
              onClick={() => setFormat(option)}
            >
              <Icon aria-hidden="true" size={17} />
              {option.name} <span>{option.ratio}</span>
            </button>
          );
        })}
      </fieldset>
      <div className={styles.stage}>
        <canvas
          ref={canvas}
          width={1080}
          height={format.height}
          role="img"
          aria-label={`Instagram ${format.name} preview. ${preview.title} ${preview.subtitle} ${preview.source} ${preview.author}`}
          style={{ aspectRatio: `1080/${format.height}` }}
        />
        {empty && <p style={{ color: theme.ink }}>Add a title or cover</p>}
      </div>
      <div className={styles.dimensions}>
        <span>1080 × {format.height} px</span>
        {(showExample || empty) && (
          <button
            type="button"
            onClick={useExample}
            disabled={busy || !exampleImage}
          >
            Edit example <ArrowRightIcon size={14} aria-hidden="true" />
          </button>
        )}
        {exportError && <p role="alert">{exportError}</p>}
      </div>
    </div>
  );
}
