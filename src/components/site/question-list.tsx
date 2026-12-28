import { JsonLd } from "@/components/seo/json-ld";
import { faqPageSchema } from "@/lib/schema";
import { H2 } from "@/ui/typography";

export interface QuestionItem {
  q: string;
  a: string;
}

/**
 * Questions with their full answers always visible (no accordion), plus the
 * matching FAQPage data. Each answer stands on its own so a search engine or an
 * AI assistant can quote it without the rest of the page.
 */
export function QuestionList({ title, items }: { title: string; items: QuestionItem[] }) {
  return (
    <div>
      <JsonLd data={faqPageSchema(items.map((i) => ({ question: i.q, answer: i.a })))} />
      <H2>{title}</H2>
      <dl className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {items.map((i) => (
          <div key={i.q}>
            <dt className="font-display text-xl font-bold text-fg">{i.q}</dt>
            <dd className="mt-3 font-text text-[1.075rem] leading-[1.9] text-fg-muted">{i.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
