import { OG_IMAGE_SIZE } from "@/components/og-card";
import { shareImage } from "./share-image";

export const alt = "Security Writeups | andrewvirya.me";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return shareImage();
}
