import { CTF_PLATFORMS } from "./ctfPlatforms";

export const SOCIALS = [
  {
    name: "LI",
    label: "LinkedIn",
    href: "https://linkedin.com/in/andrew-virya-victorio",
  },
  { name: "GH", label: "GitHub", href: "https://github.com/dedgh0st" },
  { name: "GR", label: "Gravatar", href: "https://gravatar.com/andrewvirya" },
  { name: "IG", label: "Instagram", href: "https://instagram.com/avv_210" },
  { name: "X", label: "X", href: "https://x.com/avv_210" },
] as const;

export const MEDIA = {
  medium: "https://medium.com/@dedgh0st",
  tiktok: "https://www.tiktok.com/@andrewvirya",
  youtube: "https://www.youtube.com/@d3dgh0st",
};

export const PROFESSIONAL_LINKS = [
  ...SOCIALS.filter(({ name }) => name === "LI" || name === "GH"),
  ...CTF_PLATFORMS.filter(
    ({ domain }) => domain === "tryhackme.com" || domain === "hackthebox.com",
  ).map(({ name, href }) => ({ label: name, href })),
];

export const PROFILE_URLS = [
  ...SOCIALS.map(({ href }) => href),
  ...Object.values(MEDIA),
  ...CTF_PLATFORMS.filter(({ domain }) => domain !== "portswigger.net").map(
    ({ href }) => href,
  ),
];
