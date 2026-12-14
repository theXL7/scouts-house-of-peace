import Image from "next/image";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LocaleDocument from "@/components/LocaleDocument";
import { getPageBreadcrumbs, serializeJsonLd } from "@/lib/seo";
import { ORGANIZATION_EMAIL, STATUTES_PDF_PATH } from "@/lib/organization";
import { withBasePath } from "@/lib/site";
import { getDirection, getJoinUsPath, getLocalePath, getMessages, type Locale } from "@/messages";
import { aboutByLocale, leadershipRoles } from "@/messages/about";

// Keep the supplied emphasis as semantic text, including isolated dates and names in RTL.
function InlineText({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((part, index) => {
    if (part.startsWith("**")) {
      return <strong key={index}><bdi>{part.slice(2, -2)}</bdi></strong>;
    }
    if (part.startsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

// Statutes link and leadership roles. The roles and names live in messages/about.ts.
function GovernanceDetails({ locale }: { locale: Locale }) {
  const copy = aboutByLocale[locale].governance;
  const [beforeEmail, afterEmail] = copy.statutesRequest.split("{email}");

  return (
    <>
      <p className="mt-4">
        {STATUTES_PDF_PATH ? (
          <a href={withBasePath(STATUTES_PDF_PATH)} download className="font-semibold text-[#264D3B] underline underline-offset-4">
            {copy.statutesDownload}
          </a>
        ) : (
          <>
            {beforeEmail}
            <a href={`mailto:${ORGANIZATION_EMAIL}`} dir="ltr" className="font-semibold text-[#264D3B] underline underline-offset-4">
              {ORGANIZATION_EMAIL}
            </a>
            {afterEmail}
          </>
        )}
      </p>

      {/* LEADERSHIP block: edit leadershipRoles in messages/about.ts after the new bureau takes office. */}
      <div id="leadership" className="mt-8 rounded-xl border border-[#D8CFBC] bg-[#FBF8F1] px-5 py-5">
        <h3 className="text-xl text-[#264D3B]!">{copy.leadershipTitle}</h3>
        <p className="mt-2 text-sm text-[#554A40]">{copy.leadershipNote}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {leadershipRoles.map(({ role, name, nameAr }) => {
            const displayName = (locale === "ar" && nameAr) || name;
            return (
              <div key={role.en} className="rounded-lg border border-[#E3D8C6] bg-[#FFFDFC] px-4 py-3">
                <dt className="text-sm font-semibold text-[#264D3B]">{role[locale]}</dt>
                <dd className={displayName ? "mt-1" : "mt-1 text-sm italic text-[#7B756B]"}>
                  {displayName || copy.pendingLabel}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </>
  );
}

export default function AboutPage({ locale }: { locale: Locale }) {
  const copy = aboutByLocale[locale];
  const messages = getMessages(locale);
  const homePath = getLocalePath(locale);
  const navigation = messages.navigation.map((item) => ({
    ...item,
    href: item.href.startsWith("#") && item.href !== "#contact" ? `${homePath}${item.href}` : item.href,
  }));
  const sections: { id: string; title: string; paragraphs?: string[] }[] = [
    { id: "history", title: copy.history.title },
    { id: "name", ...copy.nameStory },
    { id: "education", ...copy.approach },
    { id: "governance", ...copy.governance },
    { id: "future", ...copy.future },
  ];

  return (
    <div lang={locale} dir={getDirection(locale)} className="locale-root bg-[#F7F3EC] text-[#2A2A2A]">
      <LocaleDocument locale={locale} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(getPageBreadcrumbs("about", locale)) }} />
      <Header locale={locale} navigation={navigation} copy={messages.header} languageLabels={messages.languageLabels} brandHref={homePath} joinHref={getJoinUsPath(locale)} />
      <main>
        <section aria-labelledby="identity" className="border-b border-[#D8CFBC] bg-[linear-gradient(135deg,#FBF8F1,#EEE4D3)] px-6 pb-12 pt-32 sm:px-10 sm:pb-16 lg:pt-40">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#CFC2AB] pb-8 sm:flex-nowrap">
              <div>
                <p className="mb-4 flex items-center gap-3 font-semibold text-[#264D3B] before:h-px before:w-9 before:bg-[#B86A4A]">{copy.name}</p>
                <h1 id="identity" className="text-5xl leading-tight text-[#264D3B]! sm:text-6xl lg:text-7xl">{copy.title}</h1>
                <p className="mt-4 max-w-xl text-base text-[#554A40] sm:text-lg"><em>{copy.subtitle}</em></p>
              </div>
              <Image src={withBasePath("/logos/scouts-maison-paix-green-logo.png")} alt="" width={180} height={180} className="hidden w-32 shrink-0 object-contain sm:block lg:w-44" />
            </div>
            <div className="mt-8 grid gap-5 text-[1.06rem] leading-[1.85] md:grid-cols-2 md:gap-12">
              {copy.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>
        <div className="mx-auto grid max-w-[69rem] gap-10 px-6 pt-10 sm:px-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20 lg:pt-16">
          <nav aria-label={copy.contentsLabel} className="self-start border-s-2 border-[#B86A4A] ps-5 lg:sticky lg:top-32">
            <p className="mb-2 text-sm font-bold text-[#264D3B]">{copy.contentsLabel}</p>
            <ul>
              {sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`} className="inline-block py-1.5 text-[#414C42] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">{title}</a></li>
              ))}
            </ul>
          </nav>
          <div className="min-w-0 max-w-[68ch] space-y-12 text-[1.06rem] leading-[1.9] sm:space-y-16">
            {sections.map(({ id, title, paragraphs }) => (
              <section key={id} aria-labelledby={id}>
                <h2 id={id} tabIndex={-1} className="mb-6 border-t border-[#CEBEA7] pt-5 text-3xl leading-tight text-[#264D3B]! sm:text-4xl">{title}</h2>
                {paragraphs ? paragraphs.map((paragraph, index) => (
                  <p key={paragraph} className={id === "education" && index === 1 ? "my-5 rounded-e-xl border-s-4 border-[#68846F] bg-[#E6EBE0] px-5 py-4 text-[#264D3B]" : "mt-4"}>
                    <InlineText text={paragraph} />
                  </p>
                )) : (
                  <ol role="list" className="ms-1.5 border-s border-[#BBA88A]">
                    {copy.history.milestones.map((entry) => (
                      <li key={entry[0]} className="relative space-y-4 ps-6 pb-8 last:pb-0 before:absolute before:start-[-0.36rem] before:top-2.5 before:size-2.5 before:rounded-full before:bg-[#A45B40]">
                        {entry.map((paragraph) => <p key={paragraph}><InlineText text={paragraph} /></p>)}
                      </li>
                    ))}
                  </ol>
                )}
                {id === "governance" && <GovernanceDetails locale={locale} />}
                {id === "future" && <p className="mt-8 border-s-2 border-[#B86A4A] ps-5 text-lg text-[#264D3B]"><strong>{copy.closing}</strong></p>}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer copy={messages.footer} navigation={navigation} isRtl={locale === "ar"} joinHref={getJoinUsPath(locale)} />
    </div>
  );
}
