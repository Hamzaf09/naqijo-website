/**
 * Static site configuration and verified business facts.
 * Brand names are FINAL: English "NaqiJo", Arabic "نقي الرابية".
 * Contact facts sourced from the existing business (naqijo.com).
 * Non-brand values (colors, logo) live in tokens.css / assets — not here.
 */
export const siteConfig = {
  domain: "naqijo.com",
  url: "https://www.naqijo.com",
  brand: {
    en: "NaqiJo",
    ar: "نقي الرابية",
  },
  email: "info@naqijo.com",
  brandEmail: "brand@naqijo.com",
  // Primary consultation number first (WhatsApp), then the secondary office line.
  phones: ["+962792900008", "+962793200007"],
  // The single consultation WhatsApp number used by every CTA on the site.
  whatsapp: "+962792900008",
  phonePrimary: "+962792900008",
  phoneSecondary: "+962793200007",
  address: {
    ar: "خلدا، شارع وصفي التل، مجمع فهد جريسات، الطابق الثاني، عمّان، الأردن",
    en: "Khalda, Wasfi Al Tal Street, Fahed Jarissat Complex, Second Floor, Amman, Jordan",
  },
  hours: {
    ar: "السبت إلى الخميس، 9 صباحاً – 5 مساءً",
    en: "Saturday to Thursday, 9 am – 5 pm",
  },
  // Position and office hours as shown on the company's Google Maps listing.
  geo: { latitude: 31.9963697, longitude: 35.8376479 },
  officeHours: {
    days: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "09:00",
    closes: "17:00",
  },
  social: {
    facebook: "https://www.facebook.com/people/%D9%86%D9%82%D9%8A-%D8%A7%D9%84%D8%B1%D8%A7%D8%A8%D9%8A%D8%A9-naqijo/61576560315719/",
    instagram: "https://www.instagram.com/naqijordan/",
    youtube: "",
    linkedin: "",
  },
  // Verified proof points (used across trust sections).
  stats: {
    yearsExperience: 18,
    customers: 456,
    employees: 53,
    operations: 513,
    warrantyYearsMax: 5,
  },
  // Founder — name/title exactly as provided; photo is a local brand asset.
  founder: {
    name: {
      en: "Eng. Mohammad Hakam Al-Juhani",
      ar: "م. محمد حاكم الجهني",
    },
    title: {
      en: "Founder of Naqi Al Rabieh",
      ar: "مؤسس نقي الرابية",
    },
    photo: "/brand/founder.webp",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Google local-presence values. The Maps link is the company's own listing,
 * confirmed by the owner. The others stay empty until they come from the
 * verified Business Profile; an empty value hides its button, so no placeholder
 * or fake Google link is ever rendered.
 *
 *   NEXT_PUBLIC_GOOGLE_MAPS_URL     – the business's Google Maps place URL
 *   NEXT_PUBLIC_GOOGLE_PLACE_ID     – the Google Place ID
 *   NEXT_PUBLIC_GOOGLE_REVIEW_URL   – the "write a review" short link
 *
 * The environment variable replaces the built-in Maps link when set.
 */
export const googleConfig: {
  mapsUrl: string;
  placeId: string;
  reviewUrl: string;
} = {
  mapsUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "https://maps.app.goo.gl/LxWoJcyqB8UiJvnC6",
  placeId: process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ?? "",
  reviewUrl: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_URL ?? "",
};
