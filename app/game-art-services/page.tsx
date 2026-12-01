import type { Metadata } from "next";
import dynamic from "next/dynamic";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.gameignix.com/";

const GameArtClient = dynamic(
  () => import("./GameArtClient")
);

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${SITE}/game-art-services`;

  const ogImage = `${SITE}/common/ogimage/game-art-services.jpeg`;
  const ogTitle = "Game Art Studio | Game Art Services | Game Design Services | GameIgnix";
  const ogDescription =
    "GameIgnix is a leading game art studio offering top-notch game art services and design solutions, crafting stunning visuals for all major platforms and genres.";

  return {
      title: "Game Art Studio | Game Art Services | Game Design Services | GameIgnix",
      description: "GameIgnix is a leading game art studio offering top-notch game art services and design solutions, crafting stunning visuals for all major platforms and genres.",
      keywords: [
      "game art studio", "game art outsourcing studio", "game art services", "video game art studio", "game art services company", "video game art services", "game art company", "game art development company", "game design services", "game design studio", "video game design company"],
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
            alt: "Game art services - GameIgnix",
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
            alt: "Game art services - GameIgnix",
          },
        ],
      },
  };
}

export default function GameArtPageServer() {
  return <GameArtClient />;
}