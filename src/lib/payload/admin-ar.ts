import type { CollectionConfig, GlobalConfig } from "payload";

/**
 * Arabic for the admin panel. Schemas stay written in English; `arabize` turns
 * every known label, description, option and group into an { ar, en } pair, so
 * the panel follows each user's language and the schemas stay readable. Unknown
 * strings are left in English — nothing breaks when a new field is added.
 */

/** Collections and globals: [one, many]. */
const ENTITIES: Record<string, [string, string]> = {
  "contact-requests": ["طلب من الموقع", "طلبات الموقع"],
  users: ["مستخدم", "المستخدمون"],
  media: ["ملف", "مكتبة الصور"],
  categories: ["فئة", "فئات المنتجات"],
  products: ["منتج", "المنتجات"],
  services: ["خدمة", "الخدمات"],
  projects: ["مشروع", "المشاريع"],
  testimonials: ["رأي عميل", "آراء العملاء"],
  faqs: ["سؤال شائع", "الأسئلة الشائعة"],
  banners: ["بانر", "البانرات"],
  posts: ["مقال", "المدونة والأدلة"],
  conversations: ["محادثة", "المحادثات"],
  messages: ["رسالة", "الرسائل"],
  customers: ["عميل", "العملاء"],
  leads: ["فرصة بيع", "فرص البيع"],
  appointments: ["موعد", "المواعيد"],
  handoffs: ["تحويل لموظف", "التحويلات للموظفين"],
  "internal-notes": ["ملاحظة داخلية", "الملاحظات الداخلية"],
  "knowledge-entries": ["معلومة", "معلومات المساعد"],
  offers: ["عرض", "العروض"],
  "knowledge-gaps": ["سؤال بلا إجابة", "أسئلة بلا إجابة"],
  "audit-logs": ["سجل", "سجل العمليات"],
  "webhook-events": ["حدث وارد", "الأحداث الواردة"],
  settings: ["إعدادات الموقع", "إعدادات الموقع"],
  homepage: ["الصفحة الرئيسية", "الصفحة الرئيسية"],
};

/** Field name → label. */
const FIELDS: Record<string, string> = {
  about: "من نحن", address: "العنوان", alt: "وصف الصورة", amount: "السعر", answer: "الإجابة",
  author: "الكاتب", availability: "التوفر", body: "النص", bullets: "النقاط", caption: "تعليق الصورة",
  category: "الفئة", challenge: "التحدي", city: "المنطقة", clientName: "اسم العميل", company: "الشركة",
  completionDate: "تاريخ الإنجاز", content: "المحتوى", copyright: "حقوق النشر", coverImage: "صورة الغلاف",
  createdBy: "أنشأه", currency: "العملة", customerName: "اسم العميل", date: "التاريخ",
  defaultSeo: "بيانات البحث الافتراضية", description: "الوصف", desktopImage: "صورة الكمبيوتر",
  downloads: "ملفات للتحميل", email: "البريد الإلكتروني", endDate: "تاريخ الانتهاء", excerpt: "مقدمة قصيرة",
  eyebrow: "سطر علوي", faqs: "أسئلة شائعة", favicon: "أيقونة المتصفح", featured: "مميز", features: "المزايا",
  file: "الملف", footerTagline: "جملة أسفل الموقع", fullDescription: "الوصف الكامل", gallery: "معرض الصور",
  headline: "العنوان الكبير", heroEyebrow: "السطر العلوي", heroImage: "الصورة الرئيسية",
  heroPrimaryHref: "رابط الزر الأول", heroPrimaryLabel: "نص الزر الأول", heroSecondaryHref: "رابط الزر الثاني",
  heroSecondaryLabel: "نص الزر الثاني", heroSubtitle: "النص التعريفي", heroTitleAccent: "العنوان، السطر الثاني",
  heroTitleTop: "العنوان، السطر الأول", heroVideo: "فيديو الخلفية", href: "الرابط", icon: "الأيقونة",
  image: "الصورة", included: "محتويات العلبة", intent: "نوع الطلب", item: "البند", items: "العناصر",
  jobTitle: "المسمى أو المنطقة", keywords: "كلمات مفتاحية", kind: "النوع", label: "الاسم الظاهر", link: "الرابط",
  locale: "لغة الزائر", location: "الموقع", logo: "الشعار", mainImage: "الصورة الأساسية", mapUrl: "رابط الخريطة",
  metaDescription: "وصف نتيجة البحث", metaTitle: "عنوان نتيجة البحث", mobileImage: "صورة الجوال", name: "الاسم",
  notes: "التفاصيل", notification: "إشعار البريد", number: "الرقم", ogImage: "صورة المشاركة", order: "الترتيب",
  outcome: "النتيجة", parent: "الفئة الأم", phone: "الهاتف", phones: "أرقام الهاتف", photo: "الصورة الشخصية",
  pricing: "السعر", process: "خطوات العمل", propertyType: "نوع العقار", publishedAt: "آخر نشر", publishedBy: "نشره",
  question: "السؤال", quote: "نص الرأي", rating: "التقييم", relatedProducts: "منتجات ذات صلة",
  requestEmails: "بريد استقبال الطلبات", role: "الصلاحية", scope: "نطاق العمل", seo: "محركات البحث",
  shortDescription: "وصف قصير", showOnHomepage: "إظهار في الرئيسية", siteName: "اسم الموقع", sku: "رمز المنتج",
  slug: "عنوان الصفحة (الرابط)", solution: "الحل", specs: "المواصفات", staffNotes: "ملاحظات الفريق",
  startDate: "تاريخ البداية", startingFrom: "يبدأ من", state: "الحالة", stats: "الأرقام", status: "الحالة",
  step: "الخطوة", steps: "الخطوات", subcategory: "الفئة الفرعية", subtitle: "العنوان الفرعي", tag: "وسم",
  tags: "الوسوم", text: "النص", title: "العنوان", unit: "الوحدة", updatedBy: "عدّله", value: "القيمة",
  verified: "عميل موثّق", whatsapp: "واتساب", workingHours: "أوقات العمل", summary: "الملخص", channel: "القناة",
  customer: "العميل", conversation: "المحادثة", assignedTo: "الموظف المسؤول", createdAt: "تاريخ الإنشاء",
  reason: "السبب", action: "العملية", details: "التفاصيل", area: "المنطقة", budget: "الميزانية",
  productInterest: "المنتج المطلوب", preferredTime: "الوقت المفضل", stage: "المرحلة", priceJOD: "السعر بالدينار",
};

/** Tab names, options, groups and help texts, by their English wording. */
const TEXT: Record<string, string> = {
  // groups
  Admin: "الإدارة", Catalog: "المنتجات", Configuration: "الإعدادات", Content: "المحتوى", Library: "المكتبة",
  Requests: "الطلبات", Assistant: "المساعد الذكي",
  // tabs and options
  About: "من نحن", Administrator: "مدير", Apartment: "شقة", Available: "متوفر", "Blog article": "مقال مدونة",
  "Commercial building": "مبنى تجاري", "Company founder": "مؤسس الشركة", Consultation: "استشارة",
  "Contact CTA": "دعوة التواصل", Contact: "التواصل", Contacted: "تم التواصل", "Content Manager": "مدير محتوى",
  Descriptions: "الوصف", Done: "منتهي", Downloads: "ملفات للتحميل", Draft: "مسودة", "E-mail failed": "فشل إرسال البريد",
  "E-mail not configured": "البريد غير مفعّل", "E-mail sent": "تم إرسال البريد", Editor: "محرر", FAQ: "أسئلة شائعة",
  "Featured Products": "المنتجات المميزة", "Featured Project": "المشروع المميز", Features: "المزايا", Footer: "أسفل الموقع",
  General: "عام", Hero: "الواجهة", Identity: "الهوية", Images: "الصور", "JOD — Jordanian Dinar": "دينار أردني",
  "USD — US Dollar": "دولار أمريكي", Maintenance: "صيانة", "NaqiJo team": "فريق نقي الرابية", New: "جديد",
  "Not relevant": "غير مناسب", Office: "مكتب", "On order": "حسب الطلب", "Out of stock": "غير متوفر حالياً",
  "Price (public website)": "السعر الظاهر في الموقع", Process: "خطوات العمل", Products: "المنتجات", Published: "منشور",
  "Purchase & install": "شراء وتركيب", Related: "ذات صلة", Restaurant: "مطعم", "SEO & Analytics": "البحث والإحصاءات",
  SEO: "محركات البحث", "Sales (inbox)": "مبيعات", Services: "الخدمات", "Show as “Starting from”": "عرضه كسعر «يبدأ من»",
  "Show on homepage": "إظهار في الرئيسية", Social: "التواصل الاجتماعي", Solutions: "الحلول", Specifications: "المواصفات",
  Stats: "الأرقام", Status: "الحالة", Story: "القصة", "Super Admin": "مدير عام", "Technical support (inbox)": "دعم فني",
  Testimonials: "آراء العملاء", Viewer: "مشاهد", Villa: "فيلا", Warranty: "الكفالة", "Water guide": "دليل مياه",
  "What's Included": "محتويات العلبة", Why: "لماذا نحن", Active: "فعّال", Inactive: "غير فعّال",
  // row names
  Download: "ملف", FAQs: "أسئلة شائعة", Feature: "ميزة", Item: "عنصر", Items: "العناصر", Phone: "رقم", Phones: "الأرقام",
  Question: "سؤال", Questions: "الأسئلة", "Scope item": "بند", Scope: "نطاق العمل", Specification: "مواصفة",
  Step: "خطوة", Steps: "الخطوات",
  // help texts
  "Bullet list, e.g. Removes chlorine.": "نقاط قصيرة، مثل: إزالة الكلور.",
  "Consultation WhatsApp, e.g. +962792900008": "رقم واتساب الاستشارات، مثل ‎+962792900008",
  "Date shown to readers.": "التاريخ الذي يراه القارئ.",
  "Describe the image for accessibility and SEO.": "اكتب ما يظهر في الصورة، يفيد محركات البحث وضعاف البصر.",
  "Eligible for the homepage Featured section.": "يمكن أن يظهر ضمن المنتجات المميزة في الرئيسية.",
  "Google Maps link.": "رابط خرائط جوجل.",
  "Internal — the customer never sees this.": "للفريق فقط، لا يراها العميل.",
  "Introduction shown on the category page of categories added here.": "مقدمة تظهر في صفحة الفئة للفئات المضافة من هنا.",
  "Lower numbers show first.": "الرقم الأصغر يظهر أولاً.",
  "One or two sentences for cards and hero.": "جملة أو جملتان للبطاقات وأعلى الصفحة.",
  "Optional background video.": "فيديو خلفية اختياري.",
  "Optional — a child of the category.": "اختياري: فئة فرعية من الفئة.",
  "Optional — banner activates at this time.": "اختياري: وقت بدء ظهور البانر.",
  "Optional — banner deactivates at this time.": "اختياري: وقت انتهاء ظهور البانر.",
  "Optional — falls back to the desktop image.": "اختياري: إن تُرك فارغاً تُستخدم صورة الكمبيوتر.",
  "Optional.": "اختياري.",
  "PDF catalog, manual, warranty, certificates.": "ملفات PDF: كتالوج، دليل، كفالة، شهادات.",
  "Page address, e.g. central-filtration. Leave empty to generate it from the name.":
    "رابط الصفحة. اتركه فارغاً ليتولّد من الاسم تلقائياً.",
  "Page address, e.g. central-filter-jumbo. Leave empty to generate it from the name.":
    "رابط الصفحة. اتركه فارغاً ليتولّد من الاسم تلقائياً.",
  "Page address. Leave empty to generate it from the title (Arabic works too). Keep it stable after publishing.":
    "رابط الصفحة. اتركه فارغاً ليتولّد من العنوان تلقائياً، ولا تغيّره بعد النشر.",
  "Primary product image (transparent PNG ok).": "صورة المنتج الأساسية، ويُقبل PNG بخلفية شفافة.",
  "Product-specific questions and answers.": "أسئلة وأجوبة خاصة بهذا المنتج.",
  "Requests sent from the website contact form. Change the status as you follow up.":
    "الطلبات القادمة من نموذج التواصل في الموقع. غيّر الحالة أثناء المتابعة.",
  "Rich text — the main product write-up.": "الشرح الرئيسي للمنتج.",
  "Set a parent to make this a subcategory.": "اختر فئة أم لتصبح هذه فئة فرعية.",
  "Shown on the product page. Leave the amount empty to hide the price (the page then shows the consultation / quote call to action).":
    "يظهر في صفحة المنتج. اتركه فارغاً لإخفاء السعر، فيظهر بدلاً منه زر طلب استشارة أو عرض سعر.",
  "Optional icon name.": "اسم أيقونة، اختياري.",
  "Short label, e.g. Water Solutions.": "اسم قصير، مثل: حلول المياه.",
  "Show on the homepage.": "إظهار في الصفحة الرئيسية.",
  "Summary shown in listings and the hero.": "ملخص يظهر في القوائم وأعلى الصفحة.",
  "The large title on the page.": "العنوان الكبير في الصفحة.",
  "Tick only for a real customer you can identify. Shows the “verified” badge.":
    "فعّله فقط لعميل حقيقي تعرفونه. يُظهر شارة «عميل موثّق».",
  "Unlimited. Drag to reorder.": "بلا حد للعدد. اسحب لإعادة الترتيب.",
  "Where it appears on the website.": "أين يظهر في الموقع.",
  "Leave empty to auto-show 4 products from the same category.": "اتركه فارغاً لعرض 4 منتجات من الفئة نفسها.",
  "Who receives an e-mail for each website request. Separate addresses with commas. Empty = the public e-mail above.":
    "من يصله بريد عند كل طلب من الموقع. افصل العناوين بفواصل. إن تُرك فارغاً يُستخدم البريد أعلاه.",
};

/* eslint-disable @typescript-eslint/no-explicit-any */
const pair = (en: unknown): unknown =>
  typeof en === "string" && TEXT[en] ? { en, ar: TEXT[en] } : en;

/** Same wording Payload derives from a field name: `mainImage` → "Main Image". */
const words = (name: string) =>
  name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase());

function field(f: any): any {
  const out = { ...f };
  if (out.name && out.label === undefined && FIELDS[out.name] && !out.admin?.hidden) {
    out.label = { en: words(out.name), ar: FIELDS[out.name] };
  } else if (typeof out.label === "string") {
    out.label = pair(out.label);
  }
  if (out.labels) out.labels = { singular: pair(out.labels.singular), plural: pair(out.labels.plural) };
  if (out.admin?.description) out.admin = { ...out.admin, description: pair(out.admin.description) };
  if (Array.isArray(out.options)) {
    out.options = out.options.map((o: any) => (typeof o === "string" ? o : { ...o, label: pair(o.label) }));
  }
  if (Array.isArray(out.fields)) out.fields = out.fields.map(field);
  if (Array.isArray(out.tabs)) {
    out.tabs = out.tabs.map((t: any) => ({ ...t, label: pair(t.label), fields: t.fields.map(field) }));
  }
  return out;
}

const enPlural = (slug: string) => words(slug.replace(/-(.)/g, (_, c) => ` ${c.toUpperCase()}`));

function adminOf(c: any) {
  if (!c.admin) return {};
  return {
    admin: {
      ...c.admin,
      ...(c.admin.group ? { group: pair(c.admin.group) } : {}),
      ...(c.admin.description ? { description: pair(c.admin.description) } : {}),
    },
  };
}

export function arabizeCollection(c: CollectionConfig): CollectionConfig {
  const names = ENTITIES[c.slug];
  const many = typeof c.labels?.plural === "string" ? c.labels.plural : enPlural(c.slug);
  const one =
    typeof c.labels?.singular === "string"
      ? c.labels.singular
      : many.replace(/ies$/, "y").replace(/s$/, "");
  return {
    ...c,
    ...adminOf(c),
    ...(names
      ? { labels: { singular: { en: one, ar: names[0] }, plural: { en: many, ar: names[1] } } }
      : {}),
    fields: c.fields.map(field),
  };
}

export function arabizeGlobal(g: GlobalConfig): GlobalConfig {
  const names = ENTITIES[g.slug];
  return {
    ...g,
    ...adminOf(g),
    ...(names ? { label: { en: enPlural(g.slug), ar: names[0] } } : {}),
    fields: g.fields.map(field),
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */
