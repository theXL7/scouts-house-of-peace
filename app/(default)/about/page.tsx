import AboutPage from "@/components/AboutPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("about", "en");

export default function EnglishAboutPage() {
  return <AboutPage locale="en" />;
}
