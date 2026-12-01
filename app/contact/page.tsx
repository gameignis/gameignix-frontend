import type { Metadata } from "next";
import dynamic from "next/dynamic";
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.gameignix.com/";

const ContactClient = dynamic(
  () => import("./ContactClient")
);

export async function generateMetadata(): Promise<Metadata> {
  const canonical = `${SITE}/contact`;

  const ogImage = `${SITE}/common/ogimage/gameignix-contact-us.jpeg`;
  const ogTitle = "Gameignix Contact Us | Discuss Your Game Project";
  const ogDescription =
    "Have a game idea or project in mind? Contact GameIgnix today to discuss your requirements and connect with our expert game developers.";

  return {
      title: "Gameignix Contact Us | Discuss Your Game Project",
      description: "Have a game idea or project in mind? Contact GameIgnix today to discuss your requirements and connect with our expert game developers.",
      keywords: [
      "gameignix contact", "gameignix request quote", "gameignix business inquiry"],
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
            alt: "Contact us - GameIgnix",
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
            alt: "Contact us - GameIgnix",
          },
        ],
      },
  };
}

export default function ContactPageServer() {
  return <ContactClient />;
}