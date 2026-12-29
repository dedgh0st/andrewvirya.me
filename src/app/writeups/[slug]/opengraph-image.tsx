import { notFound } from "next/navigation";
import { OG_IMAGE_SIZE } from "@/components/og-card";
import { getWriteup, WRITEUPS } from "@/data/writeups";
import { shareImage } from "../share-image";

export const alt = "Security Writeup | andrewvirya.me";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return WRITEUPS.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const entry = getWriteup((await params).slug);
  if (!entry) notFound();
  return shareImage(entry);
}
