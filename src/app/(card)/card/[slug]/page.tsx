import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CardView } from "@/components/card/card-view";
import { businessCards, getCard } from "@/config/cards";
import { getServerURL } from "@/lib/env";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => businessCards.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = getCard((await params).slug);
  if (!card) return {};
  const title = `${card.name.ar} — ${card.company.ar}`;
  return {
    metadataBase: new URL(getServerURL()),
    title,
    description: card.title.ar,
    // Personal contact details: reachable by QR or link, not by search.
    robots: { index: false, follow: false },
    openGraph: { title, description: card.title.ar, images: ["/icon-512.png"] },
  };
}

export default async function CardPage({ params }: Props) {
  const card = getCard((await params).slug);
  if (!card) notFound();
  return <CardView card={card} />;
}
