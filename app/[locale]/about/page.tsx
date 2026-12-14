import AboutPage from "@/components/AboutPage";
import { getPageMetadata } from "@/lib/seo";
import { locales, type Locale } from "@/messages";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.filter((locale) => locale !== "en").map((locale) => ({ locale }));
}

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps) {
  return getPageMetadata("about", (await params).locale);
}

export default async function LocalizedAboutPage({ params }: PageProps) {
  return <AboutPage locale={(await params).locale} />;
}
