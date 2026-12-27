"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CardText } from "./draw-card";
import { useCardPreferences } from "./use-card-preferences";

const blank: CardText = { title: "", subtitle: "", author: "", source: "" };
const example: CardText = {
  title: "I’m Not Rich. Why Would Hackers Target Me?",
  subtitle:
    "You don’t have to be the target. Your device might be exactly what they’re looking for.",
  source: "Medium",
  author: "Andrew Virya Victorio",
};
export const fileTypes = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

export function useCardEditor() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const preferences = useCardPreferences();
  const { format } = preferences;
  const [url, setUrl] = useState("");
  const [text, setText] = useState(blank);
  const [exampleImage, setExampleImage] = useState<HTMLImageElement | null>(
    null,
  );
  const [cover, setCover] = useState<HTMLImageElement | null>(null);
  const [original, setOriginal] = useState<HTMLImageElement | null>(null);
  const [fit, setFit] = useState(false);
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
    preferences.resetPreferences();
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

  const upload = useCallback(
    async (file?: File) => {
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
    },
    [busy],
  );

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

  function changeUrl(value: string) {
    setUrl(value);
    setLinkError("");
  }
  function changeCover(next: HTMLImageElement | null) {
    setCover(next);
    setFit(Boolean(next));
    setCoverError("");
  }
  return {
    preferences,
    busy,
    reset,
    download,
    canDownload: !busy && !empty && (!showExample || Boolean(exampleImage)),
    link: { url, changeUrl, fetchLink, fetching, busy, linkError },
    preview: {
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
    },
    content: { text, edit },
    cover: {
      original,
      cover,
      changeCover,
      fit,
      setFit,
      upload,
      uploading,
      coverError,
    },
  };
}

export type CardEditor = ReturnType<typeof useCardEditor>;
