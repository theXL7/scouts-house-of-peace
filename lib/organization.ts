// Official facts about the association, kept in one place so the About page,
// the footer and the search-engine data (JSON-LD) always agree.

import type { Locale } from "@/messages";

export const ORGANIZATION_EMAIL = "contact@scoutsmaisonpaix.org";

// Legal name, from article 1 of the statutes. Use it only where the legal
// identity matters (JSON-LD legalName, the About page's legal paragraph).
// Titles, navigation and running text use the short brand name instead.
export const LEGAL_NAME = {
  arabic: "جمعية كشافة دار السلام المغربية",
  latin: "Scouts Maison de la Paix Marocaine",
};

// Date of the constitutive General Assembly (ISO format for JSON-LD).
export const FOUNDING_DATE = "2017-07-01";

// The league the association belongs to (member since 2022).
// This is the ONLY place its name is written: the About page, the homepage
// partner strip, the scouting-culture page and the JSON-LD all read it here.
export const LEAGUE_NAME: Record<Locale, string> = {
  en: "National League of Moroccan Scouting",
  fr: "Ligue Nationale du Scoutisme Marocain",
  ar: "الرابطة الكشفية المغربية",
};

export function getLeagueName(locale: Locale) {
  return LEAGUE_NAME[locale];
}

// Registered office (street part only; the city is added below).
//   latin:  used in English, French and the JSON-LD streetAddress
//   arabic: used on Arabic pages
// If a street is ever left empty, the address line is hidden everywhere.
export const STREET_ADDRESS = {
  latin: "260 Rue Touissite, Hay 20 Août",
  arabic: "260 زنقة تويسيت، حي 20 غشت",
};

export const POSTAL_CODE = "60800";
export const ADDRESS_LOCALITY = "Taourirt";
export const ADDRESS_REGION = "Oriental";
export const ADDRESS_COUNTRY = "MA";

const localityByLocale: Record<Locale, string> = {
  en: `${POSTAL_CODE} Taourirt, Morocco`,
  fr: `${POSTAL_CODE} Taourirt, Maroc`,
  ar: `${POSTAL_CODE} تاوريرت، المغرب`,
};

// The full one-line address for a page language, or "" while the street is unknown.
export function getFullAddress(locale: Locale) {
  const street = locale === "ar" ? STREET_ADDRESS.arabic || STREET_ADDRESS.latin : STREET_ADDRESS.latin;
  const separator = locale === "ar" ? "، " : ", ";
  return street ? `${street}${separator}${localityByLocale[locale]}` : "";
}

// ─────────────────────────────────────────────────────────────────────────
// Statutes PDF: intentionally empty. The statutes are being amended, and only
// the officially adopted version may be published. Once adopted, put the PDF
// in /public/documents/ and set its path here, e.g.
// "/documents/statuts-scouts-maison-de-la-paix.pdf". While empty, the About
// page invites visitors to request a copy by email instead.
// ─────────────────────────────────────────────────────────────────────────
export const STATUTES_PDF_PATH = "";
