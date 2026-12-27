import { ImageResponse } from "next/og";
import { OG_IMAGE_SIZE, OgCard } from "@/components/og-card";

export const alt = "Social Card Generator | andrewvirya.me";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      path="/social-cards"
      title="Social Card Generator"
      subtitle="Turn an article or your own cover into a PNG for Instagram Stories and posts."
    />,
    size,
  );
}
