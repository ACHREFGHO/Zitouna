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
  /** Screen-reader name of the toast area (Sonner adds the Alt+T shortcut after it) */
  notifications: string;
  basket: {
    empty: string;
    items: (n: number) => string;
    added: (name: string) => string;
    addOil: (name: string) => string;
    view: string;
    open: string;
  };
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
  checkout: {
    steps: [string, string, string];
    basketTitle: string;
    empty: string;
    emptyCta: string;
    remove: (name: string) => string;
    /** Shown in place of a line that was just removed, with an Undo button */
    removed: (name: string) => string;
    undo: string;
    subtotal: string;
    delivery: string;
    free: string;
    total: string;
    freeLeft: (amount: string) => string;
    freeReached: string;
    checkout: string;
    continue: string;
    back: string;
    close: string;
    detailsTitle: string;
    name: string;
    phone: string;
    phoneHint: string;
    governorate: string;
    chooseGovernorate: string;
    address: string;
    addressHint: string;
    notes: string;
    gift: string;
    giftMessage: string;
    giftHint: string;
    reviewTitle: string;
    deliverTo: string;
    payment: string;
    payOnDelivery: string;
    payOnDeliveryNote: string;
    estimate: string;
    edit: string;
    confirm: (total: string) => string;
    placing: string;
    errors: Record<"name" | "phone" | "governorate" | "address" | "items" | "generic", string>;
    doneTitle: string;
    doneText: (name: string) => string;
    orderNumber: string;
    payLater: (total: string) => string;
    done: string;
  };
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
  notifications: "Notifications",
  basket: {
    empty: "Basket, empty",
    items: (n) => `Basket, ${n} item${n > 1 ? "s" : ""}`,
    added: (name) => `${name} added to your basket`,
    addOil: (name) => `Add ${name} to basket`,
    view: "View basket",
    open: "Open basket",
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
  checkout: {
    steps: ["Basket", "Details", "Review"],
    basketTitle: "Your basket",
    empty: "Your basket is empty.",
    emptyCta: "Discover the oils",
    remove: (name) => `Remove ${name}`,
    removed: (name) => `${name} removed`,
    undo: "Undo",
    subtotal: "Subtotal",
    delivery: "Delivery",
    free: "Free",
    total: "Total",
    freeLeft: (amount) => `Add ${amount} more for free delivery`,
    freeReached: "Free delivery unlocked",
    checkout: "Checkout",
    continue: "Continue",
    back: "Back",
    close: "Close",
    detailsTitle: "Delivery details",
    name: "Full name",
    phone: "Phone",
    phoneHint: "We call to confirm the delivery time.",
    governorate: "Governorate",
    chooseGovernorate: "Choose…",
    address: "Address",
    addressHint: "Street, building, floor, city",
    notes: "Note for the courier (optional)",
    gift: "This is a gift",
    giftMessage: "Gift message (optional)",
    giftHint: "Handwritten on a card in the box. No prices inside.",
    reviewTitle: "Review your order",
    deliverTo: "Delivering to",
    payment: "Payment",
    payOnDelivery: "Cash on delivery",
    payOnDeliveryNote: "Pay the courier when your oil arrives. No card needed.",
    estimate: "Delivered across Tunisia in 2 to 4 working days.",
    edit: "Edit",
    confirm: (total) => `Confirm order · ${total}`,
    placing: "Placing your order…",
    errors: {
      name: "Please enter your full name.",
      phone: "Please enter a phone number we can call.",
      governorate: "Please choose a governorate.",
      address: "Please enter a delivery address.",
      items: "Your basket is empty.",
      generic: "Something went wrong. Please try again.",
    },
    doneTitle: "Thank you. Your order is confirmed.",
    doneText: (name) => `${name}, we'll call you within a day to arrange the delivery.`,
    orderNumber: "Order number",
    payLater: (total) => `You'll pay ${total} on delivery.`,
    done: "Back to the site",
  },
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
  notifications: "Notifications",
  basket: {
    empty: "Panier, vide",
    items: (n) => `Panier, ${n} article${n > 1 ? "s" : ""}`,
    added: (name) => `${name} ajoutée au panier`,
    addOil: (name) => `Ajouter ${name} au panier`,
    view: "Voir le panier",
    open: "Ouvrir le panier",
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
  checkout: {
    steps: ["Panier", "Livraison", "Récapitulatif"],
    basketTitle: "Votre panier",
    empty: "Votre panier est vide.",
    emptyCta: "Découvrir les huiles",
    remove: (name) => `Retirer ${name}`,
    removed: (name) => `${name} retiré du panier`,
    undo: "Annuler",
    subtotal: "Sous-total",
    delivery: "Livraison",
    free: "Offerte",
    total: "Total",
    freeLeft: (amount) => `Encore ${amount} pour la livraison offerte`,
    freeReached: "Livraison offerte",
    checkout: "Commander",
    continue: "Continuer",
    back: "Retour",
    close: "Fermer",
    detailsTitle: "Informations de livraison",
    name: "Nom complet",
    phone: "Téléphone",
    phoneHint: "Nous appelons pour convenir de l'heure de livraison.",
    governorate: "Gouvernorat",
    chooseGovernorate: "Choisir…",
    address: "Adresse",
    addressHint: "Rue, immeuble, étage, ville",
    notes: "Note pour le livreur (facultatif)",
    gift: "C'est un cadeau",
    giftMessage: "Message cadeau (facultatif)",
    giftHint: "Écrit à la main sur une carte dans le coffret. Aucun prix à l'intérieur.",
    reviewTitle: "Vérifiez votre commande",
    deliverTo: "Livraison à",
    payment: "Paiement",
    payOnDelivery: "Paiement à la livraison",
    payOnDeliveryNote: "Vous payez le livreur à la réception. Aucune carte nécessaire.",
    estimate: "Livré partout en Tunisie en 2 à 4 jours ouvrables.",
    edit: "Modifier",
    confirm: (total) => `Confirmer la commande · ${total}`,
    placing: "Envoi de votre commande…",
    errors: {
      name: "Veuillez saisir votre nom complet.",
      phone: "Veuillez saisir un numéro où nous pouvons vous joindre.",
      governorate: "Veuillez choisir un gouvernorat.",
      address: "Veuillez saisir une adresse de livraison.",
      items: "Votre panier est vide.",
      generic: "Une erreur est survenue. Veuillez réessayer.",
    },
    doneTitle: "Merci. Votre commande est confirmée.",
    doneText: (name) => `${name}, nous vous appelons dans la journée pour organiser la livraison.`,
    orderNumber: "Numéro de commande",
    payLater: (total) => `Vous paierez ${total} à la livraison.`,
    done: "Retour au site",
  },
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
  notifications: "الإشعارات",
  basket: {
    empty: "السلة فارغة",
    items: (n) => `السلة، ${n} ${n === 1 ? "منتج" : n === 2 ? "منتجان" : n <= 10 ? "منتجات" : "منتجًا"}`,
    added: (name) => `أُضيف «${name}» إلى سلتك`,
    addOil: (name) => `أضف «${name}» إلى السلة`,
    view: "عرض السلة",
    open: "فتح السلة",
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
  checkout: {
    steps: ["السلة", "التوصيل", "المراجعة"],
    basketTitle: "سلتك",
    empty: "سلتك فارغة.",
    emptyCta: "اكتشف الزيوت",
    remove: (name) => `احذف «${name}»`,
    removed: (name) => `حُذف «${name}» من السلة`,
    undo: "تراجع",
    subtotal: "المجموع الفرعي",
    delivery: "التوصيل",
    free: "مجاني",
    total: "المجموع",
    freeLeft: (amount) => `أضف ${amount} للحصول على توصيل مجاني`,
    freeReached: "التوصيل مجاني",
    checkout: "إتمام الطلب",
    continue: "متابعة",
    back: "رجوع",
    close: "إغلاق",
    detailsTitle: "معلومات التوصيل",
    name: "الاسم الكامل",
    phone: "الهاتف",
    phoneHint: "نتصل بك لتحديد موعد التوصيل.",
    governorate: "الولاية",
    chooseGovernorate: "اختر…",
    address: "العنوان",
    addressHint: "الشارع، العمارة، الطابق، المدينة",
    notes: "ملاحظة لعامل التوصيل (اختياري)",
    gift: "هذه هدية",
    giftMessage: "رسالة الهدية (اختياري)",
    giftHint: "تُكتب باليد على بطاقة داخل العلبة. دون أسعار.",
    reviewTitle: "راجع طلبك",
    deliverTo: "التوصيل إلى",
    payment: "الدفع",
    payOnDelivery: "الدفع عند الاستلام",
    payOnDeliveryNote: "تدفع لعامل التوصيل عند وصول الزيت. دون بطاقة بنكية.",
    estimate: "توصيل إلى كامل تراب الجمهورية خلال 2 إلى 4 أيام عمل.",
    edit: "تعديل",
    confirm: (total) => `تأكيد الطلب · ${total}`,
    placing: "جارٍ إرسال طلبك…",
    errors: {
      name: "يرجى إدخال الاسم الكامل.",
      phone: "يرجى إدخال رقم هاتف يمكننا الاتصال به.",
      governorate: "يرجى اختيار الولاية.",
      address: "يرجى إدخال عنوان التوصيل.",
      items: "سلتك فارغة.",
      generic: "حدث خطأ ما. يرجى المحاولة مجددًا.",
    },
    doneTitle: "شكرًا لك. تم تأكيد طلبك.",
    doneText: (name) => `${name}، سنتصل بك خلال يوم لترتيب التوصيل.`,
    orderNumber: "رقم الطلب",
    payLater: (total) => `ستدفع ${total} عند الاستلام.`,
    done: "العودة إلى الموقع",
  },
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
