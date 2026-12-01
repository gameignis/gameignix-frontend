import type { Metadata } from "next";
import dynamic from "next/dynamic";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.gameignix.com/";

const HomeClient = dynamic(
  () => import("./HomeClient")
);

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${SITE}/`;

  const ogImage = `${SITE}/common/ogimage/game-development-company.jpeg`;
  const ogTitle = "GameIgnix: Game Development Company | Expert Game Studio";
  const ogDescription =
    "GameIgnix is a top-rated game development company and studio crafting immersive games for mobile, console, and Web3 platforms. Let’s build your next hit.";

  return {
      title: "GameIgnix: Game Development Company | Expert Game Studio",
      description: "GameIgnix is a top-rated game development company and studio crafting immersive games for mobile, console, and Web3 platforms. Let’s build your next hit.",
      alternates: {
        canonical,
      },
      openGraph: {
      type: "website",
      siteName: "Softean",
      locale: "en_US",
      url: canonical,
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "GameIgnix: Game Development Company",
        },
      ],
     },
     twitter: {
      card: "summary_large_image",
      site: "@softeanofficial",
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: ogImage,
          alt: "GameIgnix: Game Development Company",
        },
      ],
     },
  };
}

export default function HomePage() {
  return <HomeClient />;
}