/** Digital business cards: /card/[slug]. Details exactly as given by the owner. */
export interface BusinessCard {
  slug: string;
  name: { ar: string; en: string };
  title: { ar: string; en: string };
  company: { ar: string; en: string };
  /** International format, used for links; shown to people as `phoneLabel`. */
  phone: string;
  phoneLabel: string;
  email: string;
  website: string;
  /** QR image pointing at this card's own page. */
  qr: string;
}

export const businessCards: BusinessCard[] = [
  {
    slug: "mohammad",
    name: { ar: "م. محمد الجهني", en: "Eng. Mohammad Al-Juhani" },
    title: { ar: "المدير العام", en: "General Manager" },
    company: { ar: "مجموعة نقي الرابية", en: "Naqi Al-Rabia Group" },
    phone: "+962792900008",
    phoneLabel: "0792900008",
    email: "Mohammadhakem434@icloud.com",
    website: "www.naqijo.com",
    qr: "/brand/card-mohammad-qr.svg",
  },
];

export const getCard = (slug: string) => businessCards.find((c) => c.slug === slug);
