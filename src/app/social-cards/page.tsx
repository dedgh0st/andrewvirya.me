import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import SocialCardEditor from "./social-card-editor";

const editorial = Source_Serif_4({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-editorial",
});

const title = "Social Card Generator | andrewvirya.me";
const description =
  "Turn an article link or your own cover into an Instagram Story, portrait post or square PNG. No account or credit card needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/social-cards" },
  openGraph: { title, description, type: "website", url: "/social-cards" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SocialCardsPage() {
  return (
    <div className={editorial.variable}>
      <SocialCardEditor />
    </div>
  );
}
