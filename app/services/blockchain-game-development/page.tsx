import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Script from "next/script";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.gameignix.com/";

const BlockchainGameClient = dynamic(
  () => import("./BlockchainGameClient")
);

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${SITE}/services/blockchain-game-development`;

  const ogImage = `${SITE}/common/ogimage/blockchain-game-development-company.jpeg`;
  const ogTitle = "Blockchain Game Development Company | GameIgnix";
  const ogDescription =
    "GameIgnix is a top blockchain game development company crafting NFT, play-to-earn, and Crypto games with cutting-edge design and expert developers.";

  return {
      title: "Blockchain Game Development Company | GameIgnix",
      description: "GameIgnix is a top blockchain game development company crafting NFT, play-to-earn, and Crypto games with cutting-edge design and expert developers.",
      keywords: [
      "blockchain game development",
      "blockchain game development company",
      "blockchain game developers",
      "blockchain game company",
      "blockchain game development services",
      "blockchain game development studio",
      "blockchain game development agency",
      "blockchain game app development",
      "blockchain gaming development services",
      "blockchain mobile game development"
    ],
    alternates: { canonical },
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
            alt: "Blockchain game development company | GameIgnix",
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
            alt: "Blockchain game development company | GameIgnix",
          },
        ],
      },
  };
}

export default function BlockchainGamePageServer() {
   const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Blockchain Game Development",
    url: "https://www.gameignix.com/services/blockchain-game-development",
    description:
      "GameIgnix specializes in blockchain game development, creating decentralized games with NFT integration, crypto wallets, and play-to-earn mechanics.",
  };
  return (
    <>
      <BlockchainGameClient />
      <Script
          id="blockchain-game-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    </>
  );

}