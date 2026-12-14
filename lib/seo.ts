import type { Metadata } from "next";

import { getJoinUsPath, getLocalePath, type Locale } from "@/messages";
import { withBasePath } from "@/lib/site";
import {
  ADDRESS_COUNTRY,
  ADDRESS_LOCALITY,
  ADDRESS_REGION,
  FOUNDING_DATE,
  LEAGUE_NAME,
  LEGAL_NAME,
  POSTAL_CODE,
  STREET_ADDRESS,
} from "@/lib/organization";

export type SeoPageKey = "home" | "about" | "join-us" | "scouting-culture" | "programs";

const DEFAULT_SITE_URL = "https://www.scoutsmaisonpaix.org";
// Match the existing production redirect, including deployments with the old env value.
const configuredSiteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL);
if (["scoutsmaisonpaix.org", "www.scoutsmaisonpaix.org"].includes(configuredSiteUrl.hostname)) {
  configuredSiteUrl.protocol = "https:";
  configuredSiteUrl.hostname = "www.scoutsmaisonpaix.org";
}
const SITE_URL = configuredSiteUrl.toString();
const IS_VERCEL_PREVIEW = process.env.VERCEL_ENV === "preview";
const X_DEFAULT_LOCALE: Locale = "ar";
const SITE_NAME = "Scouts Maison de La Paix";
const SITE_LOGO_PATH = "/scouts-house-of-peace-logo.png";
const OPEN_GRAPH_IMAGE_PATH = "/og/scouts-maison-paix-share.png";
const OPEN_GRAPH_IMAGE_ALT =
  "Scouts Maison de La Paix official website social sharing image";
const FACEBOOK_PROFILE_URL =
  "https://www.facebook.com/profile.php?id=100067192446286";
const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/scoutsmaisondelapaix/";

const openGraphLocaleByLocale: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  ar: "ar_MA",
};

const pageSeoByLocale: Record<
  Locale,
  Record<string, { title: string; description: string }>
> = {
  en: {
    about: {
      title: "About Us | Scouts Maison de la Paix",
      description: "Discover the Taourirt Scout group's roots in 2011, the founding of Scouts Maison de la Paix in 2017, and its approach to education for peace.",
    },
    home: {
      title:
        "Scouts Maison de La Paix | Official Association Website | Taourirt, Morocco",
      description:
        "Official website of Scouts Maison de La Paix in Taourirt, Morocco. Discover the association, peace-centered scouting programs, community impact, and contact information.",
    },
    "join-us": {
      title:
        "Join Scouts Maison de La Paix | Registration in Taourirt, Morocco",
      description:
        "Official registration and contact page for Scouts Maison de La Paix in Taourirt, Morocco. Review fees, required documents, contact details, and the pre-registration request form.",
    },
    "scouting-culture": {
      title: "Scouting Culture | Scouts Maison de La Paix",
      description: "Explore scout age groups, patrols, traditions, ceremonies, songs and peace education at Scouts Maison de La Paix in Morocco.",
    },
    programs: {
      title: "Programs & Activities | Scouts Maison de La Paix",
      description:
        "Explore camps, workshops, service, exchanges, leadership training, scout-life moments, upcoming activities, and selected highlights from Scouts Maison de La Paix.",
    },
  },
  fr: {
    about: {
      title: "Qui sommes-nous ? | Scouts Maison de la Paix",
      description: "Découvrez les racines du groupe scout de Taourirt en 2011, la fondation de Scouts Maison de la Paix en 2017 et son approche de l’éducation à la paix.",
    },
    home: {
      title:
        "Scouts Maison de La Paix | Site officiel de l'association | Taourirt, Maroc",
      description:
        "Site officiel des Scouts Maison de La Paix à Taourirt, au Maroc. Découvrez l'association, les programmes scouts pour la paix, l'impact communautaire et les informations de contact.",
    },
    "join-us": {
      title:
        "Rejoindre Scouts Maison de La Paix | Inscription à Taourirt, Maroc",
      description:
        "Page officielle d'inscription et de contact des Scouts Maison de La Paix à Taourirt, au Maroc. Consultez les frais, les documents demandés et les moyens de contact.",
    },
    "scouting-culture": {
      title: "Culture Scoute | Scouts Maison de La Paix",
      description: "Découvrez les tranches d'âge, patrouilles, traditions, cérémonies, chants et l'éducation à la paix des Scouts Maison de La Paix au Maroc.",
    },
  },
  ar: {
    about: {
      title: "من نحن | كشافة دار السلام المغربية",
      description: "تعرّف على جذور المجموعة الكشفية بتاوريرت منذ 2011، وتأسيس جمعية كشافة دار السلام المغربية سنة 2017، ومنهجها في التربية على ثقافة السلام.",
    },
    home: {
      title:
        "Scouts Maison de La Paix | الموقع الرسمي للجمعية | تاوريرت، المغرب",
      description:
        "الموقع الرسمي لجمعية Scouts Maison de La Paix في تاوريرت بالمغرب. تعرف على الجمعية وبرامجها الكشفية من أجل السلام وأثرها المجتمعي ووسائل التواصل الرسمية.",
    },
    "join-us": {
      title:
        "الانخراط في Scouts Maison de La Paix | التسجيل في تاوريرت، المغرب",
      description:
        "الصفحة الرسمية للتسجيل والتواصل الخاصة بـ Scouts Maison de La Paix في تاوريرت بالمغرب. اطلع على الرسوم والوثائق المطلوبة ووسائل التواصل ونموذج طلب المعلومات.",
    },
    "scouting-culture": {
      title: "الثقافة الكشفية | Scouts Maison de La Paix",
      description: "تعرف على المراحل العمرية والطلائع والتقاليد والمراسم والأناشيد والتربية على السلام لدى Scouts Maison de La Paix في المغرب.",
    },
  },
};

const programsSeoByLocale: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Programs & Activities | Scouts Maison de La Paix",
    description:
      "Explore camps, workshops, service, exchanges, leadership training, scout-life moments, upcoming activities, and selected highlights from Scouts Maison de La Paix.",
  },
  fr: {
    title: "Programmes et activités | Scouts Maison de La Paix",
    description:
      "Découvrez les camps, ateliers, services, échanges, formations, moments de vie scoute, activités à venir et temps forts choisis des Scouts Maison de La Paix.",
  },
  ar: {
    title: "البرامج والأنشطة | Scouts Maison de La Paix",
    description:
      "استكشف المخيمات والورشات وخدمة المجتمع والتبادل والتكوين والحياة الكشفية والأنشطة القادمة والمحطات المختارة لدى Scouts Maison de La Paix.",
  },
};

const keywordsByPage: Record<SeoPageKey, string[]> = {
  about: ["Scouts Maison de la Paix", "Taourirt", "كشافة دار السلام المغربية"],
  home: [
    "Scouts Maison de La Paix",
    "Scouts Maison de la Paix",
    "Scouts of the House of Peace",
    "كشافة دار السلام المغربية",
    "Taourirt scouts",
    "Taourirt Morocco association",
    "peace education Morocco",
    "scouting association Taourirt",
  ],
  "join-us": [
    "Join Scouts Maison de La Paix",
    "Scouts Maison de La Paix registration",
    "Taourirt scouting registration",
    "Scouts Maison de La Paix contact",
    "كشافة دار السلام المغربية",
  ],
  "scouting-culture": [
    "Scouting culture",
    "Scouts Maison de La Paix culture",
    "Moroccan scouting traditions",
    "peace scouting culture",
  ],
  programs: [
    "Scouts Maison de La Paix programs",
    "Scouts Maison de La Paix activities",
    "Taourirt scout camps",
    "peace education workshops Morocco",
    "community service scouting Morocco",
  ],
};

const organizationDescriptionByLocale: Record<Locale, string> = {
  en: "Peace-centered scouting association in Taourirt, Morocco.",
  fr: "Association scoute engagée pour la paix à Taourirt, au Maroc.",
  ar: "جمعية كشفية تعمل من أجل السلام في تاوريرت بالمغرب.",
};

function normalizeSiteUrl(siteUrl: string) {
  return siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`;
}

function getPagePath(page: SeoPageKey, locale: Locale) {
  if (page === "about") return getLocalePath(locale, "/about");
  if (page === "home") return getLocalePath(locale);
  if (page === "scouting-culture") return getLocalePath(locale, "/scouting-culture");
  if (page === "programs") return getLocalePath(locale, "/programs");
  return getJoinUsPath(locale);
}

function withTrailingSlash(path: string) {
  if (path === "/") {
    return path;
  }

  return path.endsWith("/") ? path : `${path}/`;
}

export function getAbsoluteUrl(path: string) {
  return new URL(withBasePath(path), normalizeSiteUrl(SITE_URL)).toString();
}

export function getPageUrl(page: SeoPageKey, locale: Locale) {
  return getAbsoluteUrl(withTrailingSlash(getPagePath(page, locale)));
}

function getLanguageAlternates(page: SeoPageKey) {
  return {
    en: getPageUrl(page, "en"),
    fr: getPageUrl(page, "fr"),
    ar: getPageUrl(page, "ar"),
    "x-default": getPageUrl(page, X_DEFAULT_LOCALE),
  };
}

export function getPageMetadata(page: SeoPageKey, locale: Locale): Metadata {
  const seo =
    page === "programs" ? programsSeoByLocale[locale] : pageSeoByLocale[locale][page];
  const canonicalUrl = getPageUrl(page, locale);
  const openGraphImageUrl = getAbsoluteUrl(OPEN_GRAPH_IMAGE_PATH);

  return {
    title: seo.title,
    description: seo.description,
    keywords: keywordsByPage[page],
    alternates: {
      canonical: canonicalUrl,
      languages: getLanguageAlternates(page),
    },
    openGraph: {
      type: "website",
      url: canonicalUrl,
      title: seo.title,
      description: seo.description,
      siteName: SITE_NAME,
      locale: openGraphLocaleByLocale[locale],
      images: [
        {
          url: openGraphImageUrl,
          width: 1200,
          height: 630,
          alt: OPEN_GRAPH_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [openGraphImageUrl],
    },
    robots: getRobotsMetadata(),
  };
}

export function getOrganizationStructuredData(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": getAbsoluteUrl("/#organization"),
    name: SITE_NAME,
    legalName: LEGAL_NAME.arabic,
    alternateName: [
      "Scouts Maison de la Paix",
      "كشافة دار السلام المغربية",
      LEGAL_NAME.latin,
    ],
    description: organizationDescriptionByLocale[locale],
    url: getAbsoluteUrl("/"),
    logo: getAbsoluteUrl(SITE_LOGO_PATH),
    image: getAbsoluteUrl(SITE_LOGO_PATH),
    email: "contact@scoutsmaisonpaix.org",
    telephone: "+212657171003",
    foundingDate: FOUNDING_DATE,
    address: {
      "@type": "PostalAddress",
      // streetAddress is only added once it is filled in lib/organization.ts.
      ...(STREET_ADDRESS.latin ? { streetAddress: STREET_ADDRESS.latin } : {}),
      postalCode: POSTAL_CODE,
      addressLocality: ADDRESS_LOCALITY,
      addressRegion: ADDRESS_REGION,
      addressCountry: ADDRESS_COUNTRY,
    },
    memberOf: {
      "@type": "Organization",
      // Page language first, the other two as alternates.
      name: LEAGUE_NAME[locale],
      alternateName: Object.values(LEAGUE_NAME).filter((name) => name !== LEAGUE_NAME[locale]),
    },
    sameAs: [INSTAGRAM_PROFILE_URL, FACEBOOK_PROFILE_URL],
  };
}

export function getSocialProfileUrls() {
  return {
    facebook: FACEBOOK_PROFILE_URL,
    instagram: INSTAGRAM_PROFILE_URL,
  };
}

export function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function getWebSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": getAbsoluteUrl("/#website"),
    name: SITE_NAME,
    url: getAbsoluteUrl("/"),
    inLanguage: ["en", "fr", "ar"],
    publisher: { "@id": getAbsoluteUrl("/#organization") },
  };
}

export function getPageBreadcrumbs(page: SeoPageKey, locale: Locale) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: getPageUrl("home", locale) },
      { "@type": "ListItem", position: 2, name: pageSeoByLocale[locale][page].title.split(" | ")[0], item: getPageUrl(page, locale) },
    ],
  };
}

// Reuse the same canonical, language and social conventions for content collections.
export function getCollectionMetadata(path: string, locale: Locale, title: string, description: string): Metadata {
  const base = getPageMetadata("programs", locale);
  const url = getAbsoluteUrl(getLocalePath(locale, path));
  return {
    ...base,
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(["en", "fr", "ar", "x-default"].map((language) => [language, getAbsoluteUrl(getLocalePath(language === "x-default" ? X_DEFAULT_LOCALE : language as Locale, path))])),
    },
    openGraph: { ...base.openGraph, title, description, url },
    twitter: { ...base.twitter, title, description },
  };
}

export function getSiteOrigin() {
  return new URL(normalizeSiteUrl(SITE_URL)).origin;
}

export function isSearchIndexingEnabled() {
  return !IS_VERCEL_PREVIEW;
}

export function getRobotsMetadata(): Metadata["robots"] {
  if (!isSearchIndexingEnabled()) {
    return {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    };
  }

  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  };
}
