export const formats = [
  { name: "Story", ratio: "9:16", height: 1920 },
  { name: "Post", ratio: "4:5", height: 1350 },
  { name: "Square", ratio: "1:1", height: 1080 },
] as const;

export const themes = [
  { name: "Paper", background: "#faf5e9", ink: "#211d18" },
  { name: "Ink", background: "#181818", ink: "#faf9f6" },
  { name: "White", background: "#ffffff", ink: "#151515" },
  { name: "Sage", background: "#d1e4cf", ink: "#152c20" },
  { name: "Sky", background: "#cbdffb", ink: "#142442" },
  { name: "Coral", background: "#ff674f", ink: "#281410" },
] as const;

export type CardText = {
  title: string;
  subtitle: string;
  source: string;
  author: string;
};
type Context = CanvasRenderingContext2D;
export type Typeface = "Editorial" | "Modern" | "Mono";
export type CardStyle = {
  theme: (typeof themes)[number];
  typeface: Typeface;
  fit: boolean;
};

const width = 1080;
const inset = 72;
const inner = width - 2 * inset;

function wrap(ctx: Context, text: string, maxWidth: number) {
  const lines: string[] = [];
  for (const paragraph of text.trim().split(/\n/)) {
    let line = "";
    for (const word of paragraph.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width <= maxWidth) {
        line = next;
        continue;
      }
      if (line) lines.push(line);
      line = "";
      for (const char of word) {
        if (line && ctx.measureText(line + char).width > maxWidth) {
          lines.push(line);
          line = "";
        }
        line += char;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}

// Balance the headline without adding lines or splitting a word to fit.
function balanceTitle(ctx: Context, lines: string[], text: string) {
  if (lines.length < 2 || text.includes("\n")) return lines;
  const words = text.trim().split(/\s+/);
  const longest = Math.max(...words.map((word) => ctx.measureText(word).width));
  for (
    let width = inner * 0.95;
    width > Math.max(inner * 0.5, longest);
    width -= 36
  ) {
    const candidate = wrap(ctx, text, width);
    if (candidate.length > lines.length) break;
    lines = candidate;
  }
  return lines;
}

function oneLine(ctx: Context, text: string, space: number) {
  if (ctx.measureText(text).width <= space) return text;
  let line = "";
  for (const char of text) {
    if (ctx.measureText(`${line + char}…`).width > space) break;
    line += char;
  }
  return `${line}…`;
}

function paintCover(
  ctx: Context,
  image: HTMLImageElement,
  y: number,
  height: number,
  fit: boolean,
) {
  const { naturalWidth: w, naturalHeight: h } = image;
  const scale = (fit ? Math.min : Math.max)(inner / w, height / h);
  ctx.save();
  ctx.beginPath();
  ctx.rect(inset, y, inner, height);
  ctx.clip();
  ctx.drawImage(
    image,
    (width - w * scale) / 2,
    y + (height - h * scale) / 2,
    w * scale,
    h * scale,
  );
  ctx.restore();
}

export function drawCard(
  canvas: HTMLCanvasElement,
  text: CardText,
  image: HTMLImageElement | null,
  style: CardStyle,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { height } = canvas;
  const story = height === 1920;
  const square = height === 1080;
  const { theme, typeface, fit } = style;
  const fonts = getComputedStyle(canvas);
  const serif = fonts.getPropertyValue("--font-editorial") || "Georgia, serif";
  const sans =
    fonts.getPropertyValue("--font-geist-sans") || "Arial, sans-serif";
  const mono = fonts.getPropertyValue("--font-geist-mono") || "monospace";
  const face =
    typeface === "Editorial" ? serif : typeface === "Mono" ? mono : sans;
  const source = text.source.trim();
  const author = text.author.trim();

  ctx.fillStyle = theme.background;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = ctx.strokeStyle = theme.ink;
  ctx.imageSmoothingQuality = "high";
  ctx.textBaseline = "middle";
  const gap = story ? 48 : square ? 26 : 34;
  const margin = story ? 215 : square ? 48 : 64;
  const top = source ? (story ? 78 : 62) + gap : 0;
  const bottom = author ? gap + 52 : 0;
  const room = height - margin * 2 - top - bottom;
  const natural = image
    ? (inner * image.naturalHeight) / image.naturalWidth
    : 0;
  const maxCover = image
    ? Math.min(fit ? natural : Infinity, story ? 720 : square ? 450 : 590)
    : 0;
  const imageOnly = !text.title.trim() && !text.subtitle.trim();
  const minCover = image
    ? Math.min(maxCover, room * (imageOnly ? 1 : 0.39))
    : 0;

  // Measure the same fonts used for painting. Keep a minimum share for the image
  // and give long headlines more room before reducing their size.
  const layout = (size: number) => {
    const titleFont = `700 ${size}px ${face}`;
    const tracking = `${-size * 0.038}px`;
    ctx.font = titleFont;
    ctx.letterSpacing = tracking;
    // Excessive manual line breaks can otherwise push content off the canvas.
    const title = wrap(
      ctx,
      size <= 32 ? text.title.replace(/\s+/g, " ") : text.title,
      inner,
    );
    const subSize = Math.min(
      story ? 50 : 42,
      Math.max(26, Math.round(size * 0.51)),
    );
    const subFont = `400 ${subSize}px ${sans}`;
    ctx.font = subFont;
    ctx.letterSpacing = "0px";
    const subtitle = wrap(
      ctx,
      size <= 32 ? text.subtitle.replace(/\s+/g, " ") : text.subtitle,
      inner,
    );
    const leading = size * (typeface === "Editorial" ? 1.09 : 1.12);
    const subLeading = subSize * 1.34;
    const spacing = title.length && subtitle.length ? gap * 0.75 : 0;
    const above = image && !imageOnly ? gap * 1.2 : 0;
    const total =
      title.length * leading + subtitle.length * subLeading + spacing + above;
    return {
      title,
      titleFont,
      tracking,
      subtitle,
      subFont,
      leading,
      subLeading,
      spacing,
      above,
      total,
    };
  };

  let size = (story ? 110 : square ? 78 : 92) + (image ? 0 : 28);
  let lines = layout(size);
  while (lines.total + minCover > room && size > 24) {
    size -= 2;
    lines = layout(size);
  }
  const coverHeight = image
    ? Math.max(0, Math.min(imageOnly ? room : maxCover, room - lines.total))
    : 0;
  let y = (height - top - bottom - coverHeight - lines.total) / 2;
  ctx.letterSpacing = "0px";
  if (source) {
    const mid = y + (top - gap) / 2;
    ctx.font = `700 ${story ? 64 : 54}px ${face}`;
    ctx.letterSpacing = "-2px";
    ctx.fillText(oneLine(ctx, source, inner - 88), inset, mid);
    const right = width - inset - 4;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(right - 37, mid + 19);
    ctx.lineTo(right, mid - 18);
    ctx.moveTo(right - 36, mid - 18);
    ctx.lineTo(right, mid - 18);
    ctx.lineTo(right, mid + 18);
    ctx.stroke();
    y += top;
  }
  if (image && coverHeight) paintCover(ctx, image, y, coverHeight, fit);
  y += coverHeight + lines.above;
  ctx.font = lines.titleFont;
  ctx.letterSpacing = lines.tracking;
  for (const line of balanceTitle(ctx, lines.title, text.title)) {
    ctx.fillText(line, inset, y + lines.leading * 0.45);
    y += lines.leading;
  }
  y += lines.spacing;
  ctx.font = lines.subFont;
  ctx.letterSpacing = "0px";
  ctx.globalAlpha = 0.8;
  for (const line of lines.subtitle) {
    ctx.fillText(line, inset, y + lines.subLeading / 2);
    y += lines.subLeading;
  }
  ctx.globalAlpha = 1;
  if (author) {
    y += gap + 26;
    ctx.fillRect(inset, y, 52, 3);
    ctx.font = `550 ${story ? 40 : 34}px ${sans}`;
    ctx.fillText(oneLine(ctx, author, inner - 76), inset + 76, y);
  }
}
