import { getFullAddress, getLeagueName, LEGAL_NAME } from "@/lib/organization";

import type { Locale } from "./index";

type Section = { title: string; paragraphs: string[] };
type AboutCopy = {
  title: string;
  name: string;
  subtitle: string;
  contentsLabel: string;
  intro: string[];
  history: { title: string; milestones: string[][] };
  // Legal-basis paragraph, placed right after the 2017 founding paragraph.
  // `office` is only shown once the street address is set in lib/organization.ts.
  legal: { basis: string; office: string };
  nameStory: Section;
  approach: Section;
  governance: Section & {
    statutesDownload: string;
    statutesRequest: string;
    leadershipTitle: string;
  };
  future: Section;
  closing: string;
};

// All locales share this member order and the supplied French/English name spelling.
// Role titles name the office, not the holder: they stay gender-neutral, e.g.
// "المكلف(ة)" or "Responsable adjoint(e)", so they remain correct when the bureau changes.
export const committeeMembers: {
  id: string;
  name: string;
  nameAr: string;
  role: Record<Locale, string>;
}[] = [
  {
    id: "faiza-bellaziz",
    name: "Faiza Bellaziz",
    nameAr: "فائزة بلعزيز",
    role: {
      ar: "الرئيس(ة)",
      fr: "Président(e)",
      en: "President",
    },
  },
  {
    id: "meryem-khenfri",
    name: "Meryem Khanfri",
    nameAr: "مريم خنفري",
    role: {
      ar: "نائب(ة) الرئيس(ة)",
      fr: "Vice-président(e)",
      en: "Vice President",
    },
  },
  {
    id: "bouchra-hammouri",
    name: "Bouchra Hammouri",
    nameAr: "بشرى هموري",
    role: {
      ar: "المكلف(ة) بالإدارة والإعلام",
      fr: "Responsable de l'administration et de la communication",
      en: "Head of Administration and Communications",
    },
  },
  {
    id: "wafae-frikech",
    name: "Wafae Frikech",
    nameAr: "وفاء فريكش",
    role: {
      ar: "نائب(ة) المكلف(ة) بالإدارة والإعلام",
      fr: "Responsable adjoint(e) de l'administration et de la communication",
      en: "Deputy Head of Administration and Communications",
    },
  },
  {
    id: "hasnae-yaagoubi",
    name: "Hasnae Yaagoubi",
    nameAr: "حسناء يعكوبي",
    role: {
      ar: "المكلف(ة) بالمالية والتجهيز",
      fr: "Responsable des finances et de l'équipement",
      en: "Head of Finance and Equipment",
    },
  },
  {
    id: "abdellah-el-bekraoui",
    name: "Abdellah El-Bekraoui",
    nameAr: "عبد الله البكراوي",
    role: {
      ar: "نائب(ة) المكلف(ة) بالمالية والتجهيز",
      fr: "Responsable adjoint(e) des finances et de l'équipement",
      en: "Deputy Head of Finance and Equipment",
    },
  },
  {
    id: "mohammed-amine-khattar",
    name: "Mohammed Amine Khattar",
    nameAr: "محمد أمين خطار",
    role: {
      ar: "المكلف(ة) بمرحلة الأشبال والزهرات",
      fr: "Responsable de la branche des louveteaux et des louvettes",
      en: "Head of the Cubs and Brownies Section",
    },
  },
  {
    id: "fatima-zahrae-el-bekraoui",
    name: "Fatima Zahrae El-Bekraoui",
    nameAr: "فاطمة الزهراء البكراوي",
    role: {
      ar: "المكلف(ة) بمرحلة الكشاف المبتدئ والمرشدات",
      fr: "Responsable de la branche des éclaireurs débutants et des guides",
      en: "Head of the Junior Scouts and Guides Section",
    },
  },
  {
    id: "yassine-bartal",
    name: "Yassine Bartal",
    nameAr: "ياسين برطال",
    role: {
      ar: "المكلف(ة) بمرحلة الكشاف المتقدم والرائدات",
      fr: "Responsable de la branche des éclaireurs avancés et des guides aînées",
      en: "Head of the Senior Scouts and Ranger Guides Section",
    },
  },
  {
    id: "abderrahmane-snoussi",
    name: "Abderrahmane Snoussi",
    nameAr: "عبد الرحمن سنوسي",
    role: {
      ar: "المكلف(ة) بمرحلة الجوالة والدليلات",
      fr: "Responsable de la branche des routiers et des guides adultes",
      en: "Head of the Rover Scouts and Senior Guides Section",
    },
  },
  {
    id: "khadija-belhajouj",
    name: "Khadija Belhajouj",
    nameAr: "خديجة بلحاجوج",
    role: {
      ar: "المكلف(ة) بالعلاقات العامة",
      fr: "Responsable des relations publiques",
      en: "Head of Public Relations",
    },
  },
];

// The Arabic text supplied by the bureau is the source of truth.
// English and French are faithful translations of it, paragraph by paragraph.
const aboutCopy: Record<Locale, AboutCopy> = {
  ar: {
    title: "من نحن",
    name: "كشافة دار السلام المغربية",
    subtitle: "جذور كشفية منذ 2011 · تأسست كجمعية مستقلة سنة 2017",
    contentsLabel: "في هذه الصفحة",
    intro: [
      "كشافة دار السلام المغربية جمعية كشفية تربوية مقرها مدينة تاوريرت، تعمل على تربية الأطفال والشباب وتنمية قدراتهم من خلال المنهج الكشفي، وخدمة المجتمع، والتربية على ثقافة السلام.",
      "تقوم تجربتنا على العمل التطوعي والمشاركة والتعلم بالممارسة، في بيئة تمنح الناشئة فرصا لاكتشاف قدراتهم، وتحمل المسؤولية، وبناء علاقات قائمة على الاحترام والتعاون.",
    ],
    history: {
      title: "جذورنا ومسارنا",
      milestones: [
        [
          "تعود بداياتنا إلى **يوليوز 2011**، حين انطلقت المجموعة الكشفية التي نشأت منها الجمعية بمدينة تاوريرت، في إطار الكشفية الحسنية المغربية.",
          "خلال تلك السنوات، تشكلت مجموعة من الكشافة والقادة المتطوعين جمعتهم الأنشطة التربوية والمخيمات والعمل الجماعي. ومع تطور التجربة، اتجه عدد من أعضائها وقادتها إلى تأسيس إطار مستقل برؤية تربوية خاصة بهم.",
        ],
        [
          "في **فاتح يوليوز 2017**، انعقد الجمع العام التأسيسي لجمعية كشافة دار السلام المغربية، وتمت المصادقة على قانونها الأساسي وانتخاب أول مكتب مسير لها. وفي **18 أكتوبر 2017**، صدر وصل الإيداع النهائي للتصريح بتأسيسها.",
          "واصلت الجمعية عملها انطلاقا من الخبرة الكشفية التي راكمها أعضاؤها، مع تطوير توجهها التربوي والمؤسساتي.",
        ],
        [
          "وفي سنة **2022**، انضمت رسميا إلى **{league}**، في إطار انفتاحها على التعاون والتكوين والعمل الكشفي المشترك.",
        ],
      ],
    },
    legal: {
      basis:
        "**{legalName}** جمعية مصرح بها طبقا للظهير الشريف رقم 1.58.376 الصادر في 15 نونبر 1958 بتنظيم حق تأسيس الجمعيات.",
      office: "المقر: {address}.",
    },
    nameStory: {
      title: "لماذا دار السلام؟",
      paragraphs: [
        "يحمل اسم «دار السلام» معنى نحرص على تجسيده في حياتنا الكشفية: فضاء يشعر فيه كل فرد بالانتماء، ويتعلم فيه احترام الآخرين والمشاركة وتحمل المسؤولية.",
        "وننظر إلى السلام باعتباره ممارسة يومية تبدأ من علاقة الإنسان بذاته، وتمتد إلى علاقته بالآخرين وبالبيئة المحيطة به.",
        "توجه هذه الرؤية عملنا التربوي، وتمنح الأنشطة الكشفية بعدا مرتبطا بالحوار والتعايش والتضامن.",
      ],
    },
    approach: {
      title: "منهجنا التربوي",
      paragraphs: [
        "نعتمد المنهج الكشفي القائم على التعلم بالممارسة، والحياة داخل المجموعات الصغيرة، والتدرج في تحمل المسؤوليات، والتربية في الطبيعة، وخدمة المجتمع.",
        "وتتكامل هذه الممارسات مع التربية على ثقافة السلام من خلال ثلاثة أبعاد مترابطة: **السلام مع الذات، والسلام مع الآخر، والسلام مع البيئة**.",
        "يندرج هذا التوجه ضمن اهتمام أوسع بالتربية على السلام والتعايش الإنساني. وقد ورد اسم كشافة دار السلام بتاوريرت في التقرير السنوي لمنظمة **AISA** لسنة 2020، في سياق إحياء اليوم الدولي للعيش معا في سلام.",
        "نواصل تطوير مقاربتنا التربوية بالاستفادة من التجربة الكشفية ومن فرص التكوين والتبادل مع الفاعلين في مجالات التربية والشباب والسلام.",
      ],
    },
    governance: {
      title: "الحكامة",
      paragraphs: [
        "تُسيَّر الجمعية وفق قانونها الأساسي الذي صادق عليه الجمع العام التأسيسي في فاتح يوليوز 2017، ويتولى تدبير شؤونها مكتب مسير ينتخبه الجمع العام. والجمعية عضو في **{league}** منذ سنة 2022.",
      ],
      statutesDownload: "تحميل القانون الأساسي للجمعية (PDF)",
      statutesRequest: "يمكن طلب نسخة من القانون الأساسي للجمعية عبر البريد الإلكتروني {email}.",
      leadershipTitle: "المكتب المسير",
    },
    future: {
      title: "اليوم وآفاقنا",
      paragraphs: [
        "تظل تاوريرت نقطة انطلاقنا وموطن تجربتنا الكشفية. ومنها نواصل العمل على تطوير برامجنا، وتأهيل قادتنا، وتعزيز حضورنا في المجتمع، وتوسيع فرص التعاون داخل المغرب وخارجه.",
        "نطمح إلى بناء جمعية أكثر تنظيما وقدرة على الاستمرار، تحافظ على تجربتها وتتيح لأجيال جديدة من الأطفال والشباب الاستفادة منها.",
        "وتبقى غايتنا إعداد شباب يتحلون بالمسؤولية وروح المبادرة، ويشاركون بإيجابية في مجتمعاتهم.",
      ],
    },
    closing: "كشافة دار السلام المغربية — نحو ثقافة سلام من خلال الكشفية.",
  },
  en: {
    title: "About Us",
    name: "Scouts Maison de la Paix",
    subtitle: "Scouting roots since 2011 · Established as an independent association in 2017",
    contentsLabel: "On this page",
    intro: [
      "Scouts Maison de la Paix is an educational Scout association based in the city of Taourirt. It works to educate children and young people and develop their abilities through the Scout method, community service, and education for a culture of peace.",
      "Our experience rests on volunteering, participation, and learning by doing, in an environment that gives young people opportunities to discover their abilities, take on responsibility, and build relationships founded on respect and cooperation.",
    ],
    history: {
      title: "Our Roots and Journey",
      milestones: [
        [
          "Our beginnings go back to **July 2011**, when the Scout group from which the association grew was launched in Taourirt, within Scoutisme Hassania Marocain.",
          "Over those years, a group of Scouts and volunteer leaders took shape, brought together by educational activities, camps, and teamwork. As the experience grew, a number of its members and leaders set out to found an independent organization with an educational vision of their own.",
        ],
        [
          "On **1 July 2017**, the constitutive General Assembly of Scouts Maison de la Paix was held. It approved the association's statutes and elected its first executive bureau. On **18 October 2017**, the final receipt for the declaration of its founding was issued.",
          "The association carried on its work, building on the Scouting experience its members had gathered, while developing its educational and institutional direction.",
        ],
        [
          "In **2022**, it officially joined the **{league}**, as part of its openness to cooperation, training, and joint Scout work.",
        ],
      ],
    },
    legal: {
      basis:
        "**{legalName}** ({legalNameAr}), known as Scouts Maison de la Paix, is an association declared under Dahir 1.58.376 of 15 November 1958 governing the right of association.",
      office: "Registered office: {address}.",
    },
    nameStory: {
      title: "Why Maison de la Paix?",
      paragraphs: [
        "The name *Maison de la Paix* (House of Peace) carries a meaning we strive to embody in our Scout life: a space where everyone feels they belong, and where they learn to respect others, to take part, and to take responsibility.",
        "We see peace as an everyday practice that begins with a person's relationship with themselves and extends to their relationships with others and with the environment around them.",
        "This vision guides our educational work and gives Scout activities a dimension of dialogue, coexistence, and solidarity.",
      ],
    },
    approach: {
      title: "Our Educational Approach",
      paragraphs: [
        "We follow the Scout method, built on learning by doing, life in small groups, progressively taking on responsibility, education in nature, and community service.",
        "These practices go hand in hand with education for a culture of peace, through three connected dimensions: **peace with oneself, peace with others, and peace with the environment**.",
        "This direction is part of a wider commitment to peace education and human coexistence. Scouts Maison de la Paix of Taourirt was mentioned in the 2020 annual report of the **AISA** organization, in connection with the International Day of Living Together in Peace.",
        "We continue to develop our educational approach by drawing on Scout experience and on opportunities for training and exchange with people working in education, youth, and peace.",
      ],
    },
    governance: {
      title: "Governance",
      paragraphs: [
        "The association is run according to its statutes, approved by the constitutive General Assembly on 1 July 2017, and its affairs are managed by an executive bureau elected by the General Assembly. It has been a member of the **{league}** since 2022.",
      ],
      statutesDownload: "Download the association's statutes (PDF)",
      statutesRequest: "A copy of the association's statutes can be requested by email at {email}.",
      leadershipTitle: "Executive Committee",
    },
    future: {
      title: "Today and Our Horizons",
      paragraphs: [
        "Taourirt remains our starting point and the home of our Scout experience. From here, we keep working to develop our programmes, train our leaders, strengthen our presence in the community, and widen opportunities for cooperation in Morocco and abroad.",
        "We aspire to build a better-organized, more lasting association that preserves its experience and allows new generations of children and young people to benefit from it.",
        "Our aim remains to prepare young people who show responsibility and initiative, and who take a positive part in their communities.",
      ],
    },
    closing: "Scouts Maison de la Paix — Towards a culture of peace through Scouting.",
  },
  fr: {
    title: "Qui sommes-nous ?",
    name: "Scouts Maison de la Paix",
    subtitle: "Racines scoutes depuis 2011 · Constituée en association indépendante en 2017",
    contentsLabel: "Sur cette page",
    intro: [
      "Scouts Maison de la Paix est une association scoute éducative dont le siège est à Taourirt. Elle œuvre à l'éducation des enfants et des jeunes et au développement de leurs capacités à travers la méthode scoute, le service à la communauté et l'éducation à la culture de paix.",
      "Notre expérience repose sur le bénévolat, la participation et l'apprentissage par la pratique, dans un cadre qui offre aux jeunes l'occasion de découvrir leurs capacités, de prendre des responsabilités et de construire des relations fondées sur le respect et la coopération.",
    ],
    history: {
      title: "Nos racines et notre parcours",
      milestones: [
        [
          "Nos débuts remontent à **juillet 2011**, lorsque le groupe scout dont est issue l'association a vu le jour à Taourirt, au sein du Scoutisme Hassania Marocain.",
          "Au fil de ces années, un groupe de scouts et de responsables bénévoles s'est formé autour des activités éducatives, des camps et du travail collectif. Avec l'évolution de cette expérience, plusieurs de ses membres et responsables se sont orientés vers la création d'une structure indépendante, portée par une vision éducative qui leur est propre.",
        ],
        [
          "Le **1er juillet 2017** s'est tenue l'assemblée générale constitutive de Scouts Maison de la Paix, qui a adopté les statuts de l'association et élu son premier bureau exécutif. Le **18 octobre 2017**, le récépissé définitif de la déclaration de sa constitution a été délivré.",
          "L'association a poursuivi son action en s'appuyant sur l'expérience scoute accumulée par ses membres, tout en développant son orientation éducative et institutionnelle.",
        ],
        [
          "En **2022**, elle a officiellement rejoint la **{league}**, dans le cadre de son ouverture à la coopération, à la formation et à l'action scoute commune.",
        ],
      ],
    },
    legal: {
      basis:
        "**{legalName}** ({legalNameAr}), connue sous le nom de Scouts Maison de la Paix, est une association déclarée conformément au Dahir 1.58.376 du 15 novembre 1958 réglementant le droit d'association.",
      office: "Siège : {address}.",
    },
    nameStory: {
      title: "Pourquoi Maison de la Paix ?",
      paragraphs: [
        "Le nom *Maison de la Paix* porte un sens que nous veillons à incarner dans notre vie scoute : un espace où chacun se sent à sa place, et où il apprend à respecter les autres, à participer et à prendre ses responsabilités.",
        "Nous considérons la paix comme une pratique quotidienne qui commence par la relation de chacun avec lui-même et s'étend à sa relation avec les autres et avec son environnement.",
        "Cette vision oriente notre travail éducatif et donne aux activités scoutes une dimension de dialogue, de coexistence et de solidarité.",
      ],
    },
    approach: {
      title: "Notre approche éducative",
      paragraphs: [
        "Nous suivons la méthode scoute, fondée sur l'apprentissage par la pratique, la vie en petits groupes, la prise progressive de responsabilités, l'éducation dans la nature et le service à la communauté.",
        "Ces pratiques se complètent par une éducation à la culture de paix autour de trois dimensions liées : **la paix avec soi-même, la paix avec l'autre et la paix avec l'environnement**.",
        "Cette orientation s'inscrit dans un engagement plus large pour l'éducation à la paix et la coexistence humaine. Les Scouts Maison de la Paix de Taourirt ont été cités dans le rapport annuel 2020 de l'organisation **AISA**, à l'occasion de la Journée internationale du vivre-ensemble en paix.",
        "Nous continuons à faire évoluer notre approche éducative en tirant parti de l'expérience scoute et des occasions de formation et d'échange avec les acteurs de l'éducation, de la jeunesse et de la paix.",
      ],
    },
    governance: {
      title: "Gouvernance",
      paragraphs: [
        "L'association est régie par ses statuts, adoptés par l'assemblée générale constitutive le 1er juillet 2017, et sa gestion est assurée par un bureau exécutif élu par l'assemblée générale. Elle est membre de la **{league}** depuis 2022.",
      ],
      statutesDownload: "Télécharger les statuts de l'association (PDF)",
      statutesRequest: "Une copie des statuts de l'association peut être demandée par e-mail à {email}.",
      leadershipTitle: "Bureau exécutif",
    },
    future: {
      title: "Aujourd'hui et nos perspectives",
      paragraphs: [
        "Taourirt demeure notre point de départ et le foyer de notre expérience scoute. C'est de là que nous continuons à développer nos programmes, à former nos responsables, à renforcer notre présence dans la société et à élargir les possibilités de coopération au Maroc et à l'étranger.",
        "Nous aspirons à bâtir une association mieux organisée et plus durable, qui préserve son expérience et en fait bénéficier de nouvelles générations d'enfants et de jeunes.",
        "Notre objectif reste de former des jeunes responsables, dotés d'esprit d'initiative, qui participent positivement à la vie de leur communauté.",
      ],
    },
    closing: "Scouts Maison de la Paix — Vers une culture de paix par le scoutisme.",
  },
};

// Replaces {league}, {legalName} and {legalNameAr} with the official names
// from lib/organization.ts, so each name is written in one place only.
function fillNames(text: string, locale: Locale) {
  return text
    .replaceAll("{league}", getLeagueName(locale))
    .replaceAll("{legalNameAr}", LEGAL_NAME.arabic)
    .replaceAll("{legalName}", locale === "ar" ? LEGAL_NAME.arabic : LEGAL_NAME.latin);
}

// Inserts the legal-basis paragraph (plus the address, once known) right after
// the 2017 founding paragraph, so the history reads in order.
function withLegalParagraph(copy: AboutCopy, locale: Locale): AboutCopy {
  const address = getFullAddress(locale);
  const legalParagraph = [
    fillNames(copy.legal.basis, locale),
    address ? copy.legal.office.replace("{address}", address) : "",
  ]
    .filter(Boolean)
    .join(" ");
  const [roots, founding, league] = copy.history.milestones;
  const fill = (paragraphs: string[]) => paragraphs.map((paragraph) => fillNames(paragraph, locale));

  return {
    ...copy,
    history: {
      ...copy.history,
      milestones: [fill(roots), fill([founding[0], legalParagraph, ...founding.slice(1)]), fill(league)],
    },
    governance: { ...copy.governance, paragraphs: fill(copy.governance.paragraphs) },
  };
}

export const aboutByLocale: Record<Locale, AboutCopy> = {
  en: withLegalParagraph(aboutCopy.en, "en"),
  fr: withLegalParagraph(aboutCopy.fr, "fr"),
  ar: withLegalParagraph(aboutCopy.ar, "ar"),
};
