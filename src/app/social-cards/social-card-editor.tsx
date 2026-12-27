"use client";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckIcon,
  DownloadIcon,
  ImagesIcon,
  Link2Icon,
  LoaderCircleIcon,
  RectangleVerticalIcon,
  RotateCcwIcon,
  SmartphoneIcon,
  SquareIcon,
  UploadIcon,
  XIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ThemeSwitcher from "@/components/theme-switcher";
import { Button } from "@/components/ui/button";
import {
  type CardText,
  drawCard,
  formats,
  type Typeface,
  themes,
} from "./draw-card";
import styles from "./editor.module.css";

const blank: CardText = { title: "", subtitle: "", author: "", source: "" };
const example: CardText = {
  title: "I’m Not Rich. Why Would Hackers Target Me?",
  subtitle:
    "You don’t have to be the target. Your device might be exactly what they’re looking for.",
  source: "Medium",
  author: "Andrew Virya Victorio",
};
const formatIcons = [SmartphoneIcon, RectangleVerticalIcon, SquareIcon];
const typefaces: Typeface[] = ["Editorial", "Modern", "Mono"];
const fileTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

export default function SocialCardEditor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [text, setText] = useState(blank);
  const [exampleImage, setExampleImage] = useState<HTMLImageElement | null>(
    null,
  );
  const [cover, setCover] = useState<HTMLImageElement | null>(null);
  const [original, setOriginal] = useState<HTMLImageElement | null>(null);
  const [fit, setFit] = useState(false);
  const [format, setFormat] = useState<(typeof formats)[number]>(formats[1]);
  const [typeface, setTypeface] = useState<Typeface>("Editorial");
  const [theme, setTheme] = useState<(typeof themes)[number]>(themes[0]);
  const [fetching, setFetching] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [linkError, setLinkError] = useState("");
  const [coverError, setCoverError] = useState("");
  const [exportError, setExportError] = useState("");
  const [showExample, setShowExample] = useState(true);
  const busy = fetching || uploading;
  const preview = showExample ? example : text;
  const image = showExample ? exampleImage : cover;
  const empty = !image && !Object.values(preview).some((value) => value.trim());

  useEffect(() => {
    loadImage("/social-cards-cover.webp")
      .then(setExampleImage)
      .catch(() => setExampleImage(null));
  }, []);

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
  }, [preview, image, fit, typeface, theme, format]);

  function edit(field: keyof CardText, value: string) {
    setShowExample(false);
    setText({ ...text, [field]: value });
  }

  function reset() {
    setUrl("");
    setText(blank);
    setOriginal(null);
    setCover(null);
    setLinkError("");
    setCoverError("");
    setExportError("");
    setShowExample(false);
    setFit(false);
    setFormat(formats[1]);
    setTypeface("Editorial");
    setTheme(themes[0]);
  }

  function useExample() {
    setText(example);
    setShowExample(false);
    setCover(exampleImage);
    setOriginal(exampleImage);
    setUrl("");
    setCoverError("");
    setLinkError("");
  }

  async function fetchLink(value: string) {
    if (busy) return;
    setLinkError("");
    const input = value.trim();
    let address: URL;
    try {
      address = new URL(input.includes("://") ? input : `https://${input}`);
      if (
        !["http:", "https:"].includes(address.protocol) ||
        address.username ||
        address.password ||
        !address.hostname.includes(".")
      )
        throw new Error();
    } catch {
      setLinkError("Paste a public article link, like https://medium.com/…");
      return;
    }
    address.hash = "";
    setFetching(true);
    try {
      const response = await fetch("/api/social-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: address.href }),
        signal: AbortSignal.timeout(20000),
      });
      const data = await response.json();
      if (!response.ok) {
        setLinkError(
          data.error ||
            "Couldn’t load this link. Try entering the details below.",
        );
        return;
      }
      const imported = data.cover
        ? await loadImage(data.cover).catch(() => null)
        : null;
      setText({
        title: data.title,
        subtitle: data.subtitle,
        source: data.source,
        author: data.author,
      });
      setShowExample(false);
      setCover(imported);
      setOriginal(imported);
      setFit(Boolean(imported));
      setCoverError(
        imported ? "" : "No cover available. You can add your own.",
      );
    } catch {
      setLinkError(
        "Couldn’t fetch the article. Retry or enter the details below.",
      );
    } finally {
      setFetching(false);
    }
  }

  async function upload(file?: File) {
    if (!file || busy) return;
    if (!fileTypes.includes(file.type) || file.size > 12 * 1024 * 1024) {
      setCoverError("Choose a JPG, PNG, WebP or AVIF up to 12 MB.");
      return;
    }
    setUploading(true);
    const src = URL.createObjectURL(file);
    try {
      const next = await loadImage(src);
      setCover(next);
      setShowExample(false);
      setFit(true);
      setCoverError("");
    } catch {
      setCoverError("Couldn’t open this image. Try another cover.");
    } finally {
      URL.revokeObjectURL(src);
      setUploading(false);
    }
  }

  function download() {
    if (!canvas.current || empty || busy) return;
    setExportError("");
    canvas.current.toBlob((blob) => {
      if (!blob) {
        setExportError("Couldn’t create the PNG. Try a smaller cover.");
        return;
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `instagram-${format.name.toLowerCase()}-1080x${format.height}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }, "image/png");
  }

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-background focus:p-3"
          href="#editor"
        >
          Skip to editor
        </a>
        <Link href="/#tools" aria-label="Back to Tools" className={styles.back}>
          <ArrowLeftIcon size={17} aria-hidden="true" />
          <span>Tools</span>
        </Link>
        <h1>
          <ImagesIcon size={24} aria-hidden="true" />
          Social Card<span> Generator</span>
        </h1>
        <div className={styles.actions}>
          <ThemeSwitcher />
          <button
            type="button"
            onClick={reset}
            disabled={busy}
            aria-label="Reset editor"
            title="Reset editor"
            className={styles.reset}
          >
            <RotateCcwIcon size={16} aria-hidden="true" />
            <span>Reset</span>
          </button>
          <Button
            className={styles.download}
            onClick={download}
            disabled={busy || empty || (showExample && !exampleImage)}
          >
            <DownloadIcon aria-hidden="true" /> Download PNG
          </Button>
        </div>
      </header>

      <main className={styles.workspace} id="editor">
        <form
          className={styles.linkForm}
          onSubmit={(e) => {
            e.preventDefault();
            void fetchLink(url);
          }}
        >
          <label htmlFor="link">Article link</label>
          <div className={styles.urlRow}>
            <Link2Icon size={18} aria-hidden="true" />
            <input
              type="text"
              inputMode="url"
              autoComplete="off"
              id="link"
              placeholder="Paste a public link…"
              value={url}
              disabled={busy}
              maxLength={4096}
              onChange={(e) => {
                setUrl(e.target.value);
                setLinkError("");
              }}
              onPaste={(e) => {
                const value = e.clipboardData.getData("text").trim();
                if (!value || value.length > 4096) return;
                e.preventDefault();
                setUrl(value);
                void fetchLink(value);
              }}
              aria-invalid={Boolean(linkError)}
              aria-describedby="link-status"
            />
            <button type="submit" disabled={busy}>
              {fetching ? (
                <>
                  <LoaderCircleIcon
                    size={16}
                    className="motion-safe:animate-spin"
                    aria-hidden="true"
                  />{" "}
                  Fetching
                </>
              ) : (
                <>
                  Fetch <ArrowRightIcon size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
          <output
            id="link-status"
            className={linkError ? styles.error : styles.note}
          >
            {linkError ||
              (fetching
                ? "Looking for the cover and article details…"
                : "Paste to fetch the cover, title and subtitle.")}
          </output>
        </form>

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

        <div className={styles.editor}>
          <fieldset className={styles.details} disabled={busy}>
            <div>
              <label htmlFor="title">Title</label>
              <textarea
                id="title"
                rows={2}
                maxLength={160}
                placeholder="Give your card a headline"
                value={text.title}
                onChange={(e) => edit("title", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="subtitle">
                Subtitle <span>Optional</span>
              </label>
              <textarea
                id="subtitle"
                rows={2}
                maxLength={300}
                placeholder="Add a short description"
                value={text.subtitle}
                onChange={(e) => edit("subtitle", e.target.value)}
              />
            </div>
            <div className={styles.attribution}>
              <div>
                <label htmlFor="source">Source</label>
                <input
                  id="source"
                  placeholder="Medium"
                  maxLength={60}
                  value={text.source}
                  onChange={(e) => edit("source", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="author">Author</label>
                <input
                  id="author"
                  placeholder="@handle"
                  maxLength={70}
                  value={text.author}
                  onChange={(e) => edit("author", e.target.value)}
                />
              </div>
            </div>
            <div>
              <div className={styles.row}>
                <label htmlFor="cover">Cover image</label>
                {original && cover !== original && (
                  <button
                    type="button"
                    className={styles.restore}
                    onClick={() => {
                      setCover(original);
                      setFit(true);
                      setCoverError("");
                    }}
                  >
                    Restore original
                  </button>
                )}
              </div>
              <input
                hidden
                ref={fileInput}
                id="cover"
                type="file"
                accept={fileTypes.join(",")}
                onChange={(e) => {
                  void upload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
              <div className={styles.cover}>
                <button
                  type="button"
                  className={styles.upload}
                  onClick={() => fileInput.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    void upload(e.dataTransfer.files[0]);
                  }}
                >
                  <UploadIcon aria-hidden="true" size={16} />
                  {uploading
                    ? "Opening…"
                    : cover
                      ? "Replace cover"
                      : "Upload cover"}
                </button>
                {cover && (
                  <>
                    <div className={styles.fit}>
                      <button
                        type="button"
                        aria-pressed={fit}
                        onClick={() => setFit(true)}
                      >
                        Fit
                      </button>
                      <button
                        type="button"
                        aria-pressed={!fit}
                        onClick={() => setFit(false)}
                      >
                        Fill
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove cover"
                      className={styles.remove}
                      onClick={() => {
                        setCover(null);
                        setCoverError("");
                      }}
                    >
                      <XIcon aria-hidden="true" size={17} />
                    </button>
                  </>
                )}
              </div>
              <output className={coverError ? styles.error : styles.note}>
                {coverError || "Up to 12 MB. Your image stays on this device."}
              </output>
            </div>
          </fieldset>
          <div className={styles.design}>
            <fieldset>
              <legend>Typography</legend>
              <div className={styles.types}>
                {typefaces.map((font) => (
                  <button
                    type="button"
                    key={font}
                    aria-pressed={font === typeface}
                    onClick={() => setTypeface(font)}
                  >
                    <span aria-hidden="true">Aa</span> {font}
                  </button>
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
                    <span
                      style={{ backgroundColor: t.background, color: t.ink }}
                    >
                      {theme === t && (
                        <CheckIcon
                          aria-hidden="true"
                          size={16}
                          strokeWidth={2.5}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <a className={styles.jump} href="#preview">
            <ArrowUpIcon size={16} aria-hidden="true" /> Back to preview
          </a>
          <p className={styles.free}>
            Free to use. No account or credit card needed.
          </p>
        </div>
      </main>
    </div>
  );
}
