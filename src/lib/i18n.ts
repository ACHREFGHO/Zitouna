import type { Oil } from "@/lib/oils";

export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "zitouna-lang";

export const LOCALE_META: Record<Locale, { label: string; name: string; dir: "ltr" | "rtl" }> = {
  en: { label: "EN", name: "English", dir: "ltr" },
  fr: { label: "FR", name: "Français", dir: "ltr" },
  ar: { label: "ع", name: "العربية", dir: "rtl" },
};

type OilCopy = { tag: string; name: string; notes: string };

export type Dictionary = {
  announcement: { lead: string; link: string; arrow: string };
  nav: { story: string; oils: string; newsletter: string; main: string; openMenu: string; closeMenu: string; backToTop: string };
  language: string;
  basket: { empty: string; items: (n: number) => string; added: (name: string) => string; addOil: (name: string) => string };
  orderNow: string;
  hero: {
    eyebrow: string;
    line1: string;
    line2Before: string;
    line2Underlined: string;
    line2After: string;
    subtitle: string;
    discover: string;
    story: string;
    visual: string;
    seal: string;
  };
  story: { eyebrow: string; line1: string; line2: string; text: string; facts: { value: string; label: string }[] };
  oils: { eyebrow: string; title: string; size: string; add: string; items: Record<Oil["id"], OilCopy> };
  drawer: { oil: string; size: string; quantity: string; fewer: string; more: string; add: string };
  newsletter: {
    title: string;
    text: string;
    email: string;
    placeholder: string;
    subscribe: string;
    subscribing: string;
    invalid: string;
    success: string;
  };
  footer: { tagline: string; instagram: string; contact: string };
  intro: { welcome: string; place: string; skip: string };
};

const en: Dictionary = {
  announcement: { lead: "Harvest 2026 is pressed", link: "Order the new oil", arrow: "→" },
  nav: {
    story: "Our story",
    oils: "The oils",
    newsletter: "Newsletter",
    main: "Main",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Zitouna, back to top",
  },
  language: "Language",
  basket: {
    empty: "Basket, empty",
    items: (n) => `Basket, ${n} item${n > 1 ? "s" : ""}`,
    added: (name) => `${name} added to your basket`,
    addOil: (name) => `Add ${name} to basket`,
  },
  orderNow: "Order now",
  hero: {
    eyebrow: "Harvest 2026 · Sfax, Tunisia",
    line1: "Liquid gold",
    line2Before: "from ",
    line2Underlined: "old groves",
    line2After: "",
    subtitle:
      "Picked by hand in November, pressed within six hours. Three oils from one family's trees, some of them older than the country.",
    discover: "Discover the oils",
    story: "Our story",
    visual: "A bottle of Zitouna olive oil standing on a stone, with the sun behind it",
    seal: "Harvest 2026, Sfax, Tunisia, cold-pressed",
  },
  story: {
    eyebrow: "Our story",
    line1: "Four generations,",
    line2: "one grove",
    text: "We grow Chemlali olives, Tunisia's own variety, on dry land near Sfax. The trees get no irrigation and no shortcuts: just sun, sea wind and patience.",
    facts: [
      { value: "6 h", label: "from tree to press" },
      { value: "[N]", label: "trees in the grove" },
      { value: "1", label: "harvest a year" },
    ],
  },
  oils: {
    eyebrow: "The oils",
    title: "Three oils, one harvest",
    size: "500 ml",
    add: "Add to basket",
    items: {
      classic: { tag: "Extra virgin", name: "Classic", notes: "Green, peppery and bright. For salads, bread and everything raw." },
      organic: { tag: "Organic", name: "Organic Reserve", notes: "From our oldest trees. Rounder, with notes of almond and artichoke." },
      lemon: { tag: "Infused", name: "Lemon & Thyme", notes: "Pressed with whole lemons and wild thyme. For fish and grilled vegetables." },
    },
  },
  drawer: { oil: "Oil", size: "Size", quantity: "Quantity", fewer: "Fewer", more: "More", add: "Add to basket" },
  newsletter: {
    title: "Be first for the new harvest",
    text: "One email in November when the new oil is pressed. Nothing else.",
    email: "Email",
    placeholder: "you@example.com",
    subscribe: "Subscribe",
    subscribing: "Subscribing…",
    invalid: "Please enter a valid email address.",
    success: "Thank you. See you at the harvest.",
  },
  footer: { tagline: "Cold-pressed olive oil from the groves of Tunisia.", instagram: "Instagram", contact: "Contact" },
  intro: { welcome: "Welcome to Zitouna", place: "Cold-pressed in Sfax, Tunisia", skip: "Skip intro" },
};

const fr: Dictionary = {
  announcement: { lead: "La récolte 2026 est pressée", link: "Commander la nouvelle huile", arrow: "→" },
  nav: {
    story: "Notre histoire",
    oils: "Les huiles",
    newsletter: "Newsletter",
    main: "Principal",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    backToTop: "Zitouna, retour en haut",
  },
  language: "Langue",
  basket: {
    empty: "Panier, vide",
    items: (n) => `Panier, ${n} article${n > 1 ? "s" : ""}`,
    added: (name) => `${name} ajoutée au panier`,
    addOil: (name) => `Ajouter ${name} au panier`,
  },
  orderNow: "Commander",
  hero: {
    eyebrow: "Récolte 2026 · Sfax, Tunisie",
    line1: "De l'or liquide",
    line2Before: "de ",
    line2Underlined: "vieux vergers",
    line2After: "",
    subtitle:
      "Cueillies à la main en novembre, pressées en moins de six heures. Trois huiles issues des arbres d'une seule famille, dont certains sont plus âgés que le pays.",
    discover: "Découvrir les huiles",
    story: "Notre histoire",
    visual: "Une bouteille d'huile d'olive Zitouna posée sur une pierre, le soleil derrière elle",
    seal: "Récolte 2026, Sfax, Tunisie, pressée à froid",
  },
  story: {
    eyebrow: "Notre histoire",
    line1: "Quatre générations,",
    line2: "une oliveraie",
    text: "Nous cultivons la Chemlali, la variété propre à la Tunisie, sur les terres sèches près de Sfax. Les arbres ne sont pas irrigués et il n'y a pas de raccourcis : seulement le soleil, le vent marin et la patience.",
    facts: [
      { value: "6 h", label: "de l'arbre au pressoir" },
      { value: "[N]", label: "arbres dans l'oliveraie" },
      { value: "1", label: "récolte par an" },
    ],
  },
  oils: {
    eyebrow: "Les huiles",
    title: "Trois huiles, une récolte",
    size: "500 ml",
    add: "Ajouter au panier",
    items: {
      classic: { tag: "Vierge extra", name: "Classique", notes: "Verte, poivrée et vive. Pour les salades, le pain et tout ce qui se mange cru." },
      organic: { tag: "Bio", name: "Réserve Bio", notes: "De nos plus vieux arbres. Plus ronde, avec des notes d'amande et d'artichaut." },
      lemon: { tag: "Infusée", name: "Citron & Thym", notes: "Pressée avec des citrons entiers et du thym sauvage. Pour le poisson et les légumes grillés." },
    },
  },
  drawer: { oil: "Huile", size: "Format", quantity: "Quantité", fewer: "Moins", more: "Plus", add: "Ajouter au panier" },
  newsletter: {
    title: "Soyez les premiers pour la nouvelle récolte",
    text: "Un e-mail en novembre, quand la nouvelle huile est pressée. Rien d'autre.",
    email: "E-mail",
    placeholder: "vous@exemple.com",
    subscribe: "S'inscrire",
    subscribing: "Inscription…",
    invalid: "Veuillez saisir une adresse e-mail valide.",
    success: "Merci. Rendez-vous à la récolte.",
  },
  footer: { tagline: "Huile d'olive pressée à froid, des oliveraies de Tunisie.", instagram: "Instagram", contact: "Contact" },
  intro: { welcome: "Bienvenue chez Zitouna", place: "Pressée à froid à Sfax, Tunisie", skip: "Passer l'intro" },
};

const ar: Dictionary = {
  announcement: { lead: "حصاد 2026 قد عُصر", link: "اطلب الزيت الجديد", arrow: "←" },
  nav: {
    story: "قصتنا",
    oils: "الزيوت",
    newsletter: "النشرة البريدية",
    main: "القائمة الرئيسية",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    backToTop: "زيتونة، العودة إلى الأعلى",
  },
  language: "اللغة",
  basket: {
    empty: "السلة فارغة",
    items: (n) => `السلة، ${n} ${n === 1 ? "منتج" : n === 2 ? "منتجان" : n <= 10 ? "منتجات" : "منتجًا"}`,
    added: (name) => `أُضيف «${name}» إلى سلتك`,
    addOil: (name) => `أضف «${name}» إلى السلة`,
  },
  orderNow: "اطلب الآن",
  hero: {
    eyebrow: "حصاد 2026 · صفاقس، تونس",
    line1: "ذهبٌ سائل",
    line2Before: "من ",
    line2Underlined: "بساتين عتيقة",
    line2After: "",
    subtitle:
      "يُقطف باليد في نوفمبر ويُعصر في أقل من ست ساعات. ثلاثة زيوت من أشجار عائلة واحدة، بعضها أقدم من البلاد نفسها.",
    discover: "اكتشف الزيوت",
    story: "قصتنا",
    visual: "قارورة زيت زيتون زيتونة على حجر، والشمس خلفها",
    seal: "حصاد 2026، صفاقس، تونس، معصور على البارد",
  },
  story: {
    eyebrow: "قصتنا",
    line1: "أربعة أجيال،",
    line2: "بستان واحد",
    text: "نزرع زيتون الشملالي، الصنف التونسي الأصيل، في الأراضي الجافة قرب صفاقس. لا ريّ ولا طرق مختصرة: فقط الشمس ونسيم البحر والصبر.",
    facts: [
      { value: "6 س", label: "من الشجرة إلى المعصرة" },
      { value: "[N]", label: "شجرة في البستان" },
      { value: "1", label: "حصاد في السنة" },
    ],
  },
  oils: {
    eyebrow: "الزيوت",
    title: "ثلاثة زيوت، حصاد واحد",
    size: "500 مل",
    add: "أضف إلى السلة",
    items: {
      classic: { tag: "بكر ممتاز", name: "الكلاسيكي", notes: "أخضر، فلفلي ومنعش. للسلطات والخبز وكل ما يؤكل نيئًا." },
      organic: { tag: "عضوي", name: "العضوي الفاخر", notes: "من أقدم أشجارنا. أكثر استدارة، بنكهة اللوز والخرشوف." },
      lemon: { tag: "منكّه", name: "ليمون وزعتر", notes: "يُعصر مع الليمون الكامل والزعتر البري. للسمك والخضار المشوية." },
    },
  },
  drawer: { oil: "الزيت", size: "الحجم", quantity: "الكمية", fewer: "أقل", more: "أكثر", add: "أضف إلى السلة" },
  newsletter: {
    title: "كن أول من يتذوق الحصاد الجديد",
    text: "رسالة واحدة في نوفمبر حين يُعصر الزيت الجديد. لا شيء غير ذلك.",
    email: "البريد الإلكتروني",
    placeholder: "you@example.com",
    subscribe: "اشترك",
    subscribing: "جارٍ الاشتراك…",
    invalid: "يرجى إدخال بريد إلكتروني صحيح.",
    success: "شكرًا لك. نلقاك في موسم الحصاد.",
  },
  footer: { tagline: "زيت زيتون معصور على البارد من بساتين تونس.", instagram: "إنستغرام", contact: "اتصل بنا" },
  intro: { welcome: "مرحبًا بك في زيتونة", place: "معصور على البارد في صفاقس، تونس", skip: "تخطَّ المقدمة" },
};

export const DICTIONARIES: Record<Locale, Dictionary> = { en, fr, ar };

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

/** Runs before the first paint: applies the saved language and text direction so the page doesn't flip after loading. */
export const localeBootScript = `try{var l=localStorage.getItem("${LOCALE_STORAGE_KEY}");if(l==="fr"||l==="ar"){document.documentElement.lang=l;document.documentElement.dir=l==="ar"?"rtl":"ltr"}}catch(e){}`;
