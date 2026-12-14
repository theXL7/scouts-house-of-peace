import Image from "next/image";

import type { Messages } from "@/messages/en";
import { withBasePath } from "@/lib/site";

// The strip has two groups:
// 1. "Member of": only the league the association belongs to (shown still).
// 2. "Organisations we have worked with": everyone else, in two looping rows.
// Public institutions are shown by name (text), not by their official logo.

type LogoLabelKey = keyof Messages["trustStrip"]["logos"];

type TrustItem =
  | { type: "name"; key: LogoLabelKey }
  | {
      type: "logo";
      key: LogoLabelKey;
      src: string;
      width: number;
      height: number;
      className?: string;
    };

const LEAGUE_LOGO = {
  src: "/logos/partners/ligue-nationale-du-scoutisme-marocain.png",
  width: 2000,
  height: 2000,
};

// Row 1: public institutions (as text) and national civil-society partners.
const institutionItems: TrustItem[] = [
  { type: "name", key: "ministryEducation" },
  { type: "name", key: "ministryYouthSports" },
  { type: "name", key: "regionalAcademyOriental" },
  { type: "name", key: "communeTaourirt" },
  { type: "logo", key: "anef", src: "/logos/partners/anef.png", width: 2000, height: 2000 },
  { type: "logo", key: "anouarSalam", src: "/logos/partners/anouar-salam.png", width: 2000, height: 2000 },
  {
    type: "logo",
    key: "fncv",
    src: "/logos/partners/fncv.png",
    width: 3000,
    height: 2963,
    className: "h-[3.6rem] sm:h-[4.1rem]",
  },
  { type: "logo", key: "moroccanRedCrescent", src: "/logos/partners/moroccan-red-crescent.png", width: 2822, height: 2777 },
  { type: "logo", key: "anaMawhoob", src: "/logos/partners/ana-mawhoob.png", width: 2000, height: 2000 },
  { type: "logo", key: "arabicCalligraphy", src: "/logos/partners/arabic-calligraphy.png", width: 2000, height: 2000 },
];

// Row 2: scouting, peace and international networks.
const networkItems: TrustItem[] = [
  { type: "logo", key: "scoutsMusulmansFrance", src: "/logos/partners/logo-smf.png", width: 250, height: 250 },
  { type: "logo", key: "onsg", src: "/logos/partners/onsg-logo.png", width: 2000, height: 2000 },
  {
    type: "logo",
    key: "shm",
    src: "/logos/partners/shm.png",
    width: 2000,
    height: 2000,
    className: "h-[3.6rem] sm:h-[4.1rem]",
  },
  { type: "logo", key: "aisaOng", src: "/logos/partners/aisa-ong.png", width: 3000, height: 2963 },
  {
    type: "logo",
    key: "may16LivingTogetherPeace",
    src: "/logos/partners/logo-16-may-blue.png",
    width: 251,
    height: 293,
    className: "h-9 sm:h-10",
  },
  { type: "logo", key: "huisVanVrede", src: "/logos/partners/huis-van-vrede-logo.png", width: 3000, height: 2963 },
  { type: "logo", key: "scoutsMusulmansEspagne", src: "/logos/partners/sme-logo.png", width: 3000, height: 2963 },
  { type: "logo", key: "may16", src: "/logos/partners/16-mai.png", width: 3000, height: 2963 },
];

// Shared pill frame, so text names and logos look like one family.
const pillClassName =
  "flex h-[4rem] min-w-[9.5rem] shrink-0 items-center justify-center rounded-full border border-[#264D3B]/10 bg-[#E7E1D8]/90 px-7 shadow-[0_8px_18px_rgba(38,77,59,0.05)] sm:h-[4.45rem] sm:min-w-[11rem] sm:px-8";

// Group titles use the body font as small eyebrow labels.
const groupTitleClassName =
  "eyebrow-text text-center text-[0.7rem] font-semibold text-[#264D3B]/70 [font-family:var(--font-manrope),Arial,sans-serif]";

function TrustPill({ item, labels }: { item: TrustItem; labels: Messages["trustStrip"]["logos"] }) {
  const label = labels[item.key];

  if (item.type === "name") {
    return (
      <div className={pillClassName}>
        {/* dir="auto" lets Arabic names read right-to-left inside the LTR strip. */}
        <span dir="auto" className="whitespace-nowrap text-[0.95rem] font-semibold text-[#264D3B]/85">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className={pillClassName} title={label}>
      <Image
        src={withBasePath(item.src)}
        alt={label}
        width={item.width}
        height={item.height}
        sizes="(min-width: 640px) 192px, 152px"
        className={`h-10 w-auto max-w-none object-contain opacity-[0.92] sm:h-11 ${item.className ?? ""}`}
      />
    </div>
  );
}

// One set of pills. Copies made only for the loop are hidden from screen
// readers (aria-hidden="true") and from reduced-motion users (CSS class).
function TrustSequence({
  items,
  labels,
  hidden = false,
}: {
  items: TrustItem[];
  labels: Messages["trustStrip"]["logos"];
  hidden?: boolean;
}) {
  return (
    <div
      className={`trust-sequence flex shrink-0 items-center gap-4 px-4 sm:gap-5 sm:px-5 ${hidden ? "trust-sequence-copy" : ""}`}
      aria-hidden={hidden ? "true" : undefined}
    >
      {items.map((item) => (
        <TrustPill key={item.key} item={item} labels={labels} />
      ))}
    </div>
  );
}

// A row needs enough pills to be wider than large screens, or a gap shows
// before the loop restarts. Short rows are repeated (repeats are hidden).
const MIN_ITEMS_PER_LOOP = 12;

function MarqueeRow({
  items,
  labels,
  reverse = false,
  speedClass,
}: {
  items: TrustItem[];
  labels: Messages["trustStrip"]["logos"];
  reverse?: boolean;
  speedClass: string;
}) {
  const repeats = Math.max(1, Math.ceil(MIN_ITEMS_PER_LOOP / items.length));
  // Half of the track: the real set followed by any padding copies.
  const half = (keyPrefix: string, firstHidden: boolean) =>
    Array.from({ length: repeats }, (_, index) => (
      <TrustSequence key={`${keyPrefix}-${index}`} items={items} labels={labels} hidden={firstHidden || index > 0} />
    ));

  return (
    <div className="trust-marquee">
      {/* The track holds the same content twice and slides by half its width,
          so the loop has no visible jump. Only the very first set is read aloud. */}
      <div className={`trust-marquee-track ${speedClass} ${reverse ? "trust-marquee-track--reverse" : ""}`}>
        {half("main", false)}
        {half("copy", true)}
      </div>
    </div>
  );
}

export default function TrustStrip({ copy }: { copy: Messages["trustStrip"] }) {
  const leagueName = copy.logos.moroccanScoutingLeague;

  return (
    <section
      id="trust-strip"
      aria-label={copy.ariaLabel}
      dir="ltr"
      className="overflow-hidden border-y border-[#264D3B]/10 bg-[#E9E3D9]"
    >
      {/* Group 1: membership */}
      <div className="flex flex-col items-center gap-3 px-6 pt-6 sm:flex-row sm:justify-center sm:gap-5">
        <h2 dir="auto" className={groupTitleClassName}>
          {copy.memberOfTitle}
        </h2>
        <div className="flex items-center gap-4 rounded-full border border-[#264D3B]/12 bg-[#F7F3EC]/85 py-2 pe-6 ps-2 shadow-[0_8px_18px_rgba(38,77,59,0.05)]">
          <Image
            src={withBasePath(LEAGUE_LOGO.src)}
            alt=""
            width={LEAGUE_LOGO.width}
            height={LEAGUE_LOGO.height}
            sizes="64px"
            className="h-14 w-14 object-contain"
          />
          <span dir="auto" className="text-[0.98rem] font-semibold text-[#264D3B]">
            {leagueName}
          </span>
        </div>
      </div>

      {/* Group 2: organisations we have worked with */}
      <h2 dir="auto" className={`mt-6 px-6 ${groupTitleClassName}`}>
        {copy.workedWithTitle}
      </h2>
      <div className="relative py-3">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-[linear-gradient(90deg,#E9E3D9,rgba(233,227,217,0))]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-[linear-gradient(270deg,#E9E3D9,rgba(233,227,217,0))]" />

        <div className="space-y-3">
          <MarqueeRow items={institutionItems} labels={copy.logos} speedClass="trust-marquee-track--slow" />
          <MarqueeRow items={networkItems} labels={copy.logos} reverse speedClass="trust-marquee-track--slower" />
        </div>
      </div>
    </section>
  );
}
