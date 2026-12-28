import { businessCards, getCard } from "@/config/cards";

export const dynamicParams = false;
export const generateStaticParams = () => businessCards.map(({ slug }) => ({ slug }));

/** "Save contact": a vCard that opens straight in the phone's contacts app. */
export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const c = getCard((await params).slug);
  if (!c) return new Response(null, { status: 404 });
  const name = c.name.ar.replace(/^م\.\s*/, "");
  const [first, ...rest] = name.split(" ");
  const body = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${rest.join(" ")};${first};;م.;`,
    `FN:${c.name.ar}`,
    `ORG:${c.company.ar}`,
    `TITLE:${c.title.ar}`,
    `TEL;TYPE=CELL,VOICE:${c.phone}`,
    `EMAIL;TYPE=INTERNET:${c.email}`,
    `URL:https://${c.website}`,
    "END:VCARD",
    "",
  ].join("\r\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${c.slug}.vcf"`,
    },
  });
}
