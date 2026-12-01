import type { Metadata } from "next";
import dynamic from "next/dynamic";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.gameignix.com/";

const ServicesClient = dynamic(
  () => import("./ServicesClient")
);

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${SITE}/services`;

  const ogImage = `${SITE}/common/ogimage/game-development-services.jpeg`;
  const ogTitle = "Game Development Services | Custom Game Design Services | GameIgnix";
  const ogDescription =
    "GameIgnix offers expert game development services and tailored game design services to build high-quality games that deliver engaging gaming experiences.";

  return {
      title: "Game Development Services | Custom Game Design Services | GameIgnix",
      description: "GameIgnix offers expert game development services and tailored game design services to build high-quality games that deliver engaging gaming experiences.",
      keywords: [
      "game development services", "Video game development services", "game development solutions", "game design services", "video game design services", "online game development services", "online game design services"],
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
            alt: "Game development services - GameIgnix",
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
            alt: "Game development services - GameIgnix",
          },
        ],
      },
  };
}

export default function ServicesPageServer() {
  return <ServicesClient />;
}