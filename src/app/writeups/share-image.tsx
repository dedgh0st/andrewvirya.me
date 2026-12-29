import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { OG_IMAGE_SIZE } from "@/components/og-card";
import { WRITEUPS } from "@/data/writeups";

export async function shareImage(entry?: (typeof WRITEUPS)[number]) {
  const covers = await Promise.all(
    (entry ? [entry] : WRITEUPS).map(async ({ slug }) => {
      const buffer = await readFile(
        join(process.cwd(), "public", "writeups", `${slug}.png`),
      );
      return (
        // biome-ignore lint/performance/noImgElement: next/og renders HTML into a static PNG.
        <img
          key={slug}
          alt=""
          width={entry ? 480 : 336}
          height={entry ? 300 : 210}
          src={`data:image/png;base64,${buffer.toString("base64")}`}
          style={{ borderRadius: 12 }}
        />
      );
    }),
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 72px",
        background: "#0b0b0c",
        color: "#f1f1f1",
        fontFamily: "monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 26,
          color: "#c3c3c8",
        }}
      >
        <span>andrewvirya.me</span>
        <span style={{ color: "#ff514b" }}>/writeups</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: entry ? "row" : "column",
          alignItems: entry ? "center" : "flex-start",
          justifyContent: "space-between",
          gap: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            width: entry ? 524 : 1056,
          }}
        >
          {entry && (
            <span style={{ fontSize: 26, color: "#ff635e" }}>
              {entry.category}
            </span>
          )}
          <div
            style={{
              display: "flex",
              fontSize: entry ? 56 : 72,
              fontWeight: 700,
              letterSpacing: "-2px",
              lineHeight: 1.14,
            }}
          >
            {entry?.title ?? "Security Writeups"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 24 }}>{covers}</div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 24,
          color: "#c3c3c8",
        }}
      >
        <span style={{ width: 38, height: 4, background: "#ff514b" }} />
        Andrew Virya Victorio
      </div>
    </div>,
    OG_IMAGE_SIZE,
  );
}
