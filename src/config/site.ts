import type { SiteConfig } from "@/types";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL;

export const siteConfig: SiteConfig = {
  name: "Directorio Moyobamba",
  tagline: "Encuentra negocios, servicios y profesionales de Moyobamba.",
  description:
    "Directorio de negocios, comercios y servicios locales en Moyobamba.",
  keywords: [
    "negocios en Moyobamba",
    "directorio de Moyobamba",
    "comercios en Moyobamba",
    "servicios en Moyobamba",
  ],
  author: "Directorio Moyobamba",
  url: SITE_URL,
  logo: "/logo.png",
  // set the logoDark if you have put the logo-dark.png in the public folder
  // logoDark: "/logo-dark.png",
  // please increase the version number when you update the image
  image: `${SITE_URL}/og.png?v=1`,
  mail: "",
  utm: {
    source: "directorio-moyobamba",
    medium: "referral",
    campaign: "navigation",
  },
  links: {},
};
