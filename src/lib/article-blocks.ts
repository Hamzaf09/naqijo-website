/**
 * The simple article page (/write) edits an article as a short list of blocks.
 * These two functions translate between those blocks and the rich-text value
 * the `posts` collection stores, so both editors work on the same article.
 */
export type ArticleBlock =
  | { type: "text"; text: string }
  | { type: "heading"; text: string }
  | { type: "image"; mediaId: number; url: string };

/* eslint-disable @typescript-eslint/no-explicit-any */
const textNode = (text: string) => ({
  type: "text", version: 1, detail: 0, format: 0, mode: "normal", style: "", text,
});
const element = (type: string, text: string, extra: object = {}) => ({
  type, version: 1, format: "", indent: 0, direction: "rtl", children: [textNode(text)], ...extra,
});
const nodeId = () =>
  Array.from({ length: 24 }, () => Math.floor(Math.random() * 16).toString(16)).join("");

/** Every line the writer types becomes a paragraph; blank lines are only spacing. */
export function blocksToContent(blocks: ArticleBlock[]): any {
  const children = blocks.flatMap((b): any[] => {
    if (b.type === "image") {
      return [{ type: "upload", version: 3, format: "", id: nodeId(), relationTo: "media", value: b.mediaId, fields: null }];
    }
    const lines = b.text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    return b.type === "heading"
      ? lines.length ? [element("heading", lines.join(" "), { tag: "h2" })] : []
      : lines.map((l) => element("paragraph", l, { textFormat: 0, textStyle: "" }));
  });
  if (children.length === 0) return null;
  return { root: { type: "root", version: 1, format: "", indent: 0, direction: "rtl", children } };
}

/** Text of a paragraph or heading, or null when it carries formatting we would lose. */
function plainText(node: any): string | null {
  let out = "";
  for (const c of node.children ?? []) {
    if (c.type === "linebreak") out += "\n";
    else if (c.type === "text" && !c.format && !c.style) out += c.text;
    else return null;
  }
  return out;
}

/**
 * Blocks for a stored article, or null when it uses formatting the simple page
 * cannot show (bold, lists, links…); the page then leaves the text untouched.
 */
export function contentToBlocks(content: any): ArticleBlock[] | null {
  const blocks: ArticleBlock[] = [];
  for (const node of content?.root?.children ?? []) {
    const last = blocks[blocks.length - 1];
    if (node.type === "upload" && node.relationTo === "media") {
      const id = typeof node.value === "object" ? node.value?.id : node.value;
      if (!id) return null;
      blocks.push({ type: "image", mediaId: Number(id), url: node.value?.url ?? "" });
      continue;
    }
    const heading = node.type === "heading" && node.tag === "h2";
    if (!heading && node.type !== "paragraph") return null;
    const text = plainText(node);
    if (text === null) return null;
    if (!text.trim()) continue;
    if (heading) blocks.push({ type: "heading", text });
    else if (last?.type === "text") last.text += `\n\n${text}`;
    else blocks.push({ type: "text", text });
  }
  return blocks;
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** Summary for cards and search results, cut at a word. */
export function autoExcerpt(blocks: ArticleBlock[], max = 160): string {
  const text = blocks
    .flatMap((b) => (b.type === "text" ? [b.text] : []))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), 1)).replace(/[،,.:؛]+$/, "")}…`;
}

/** Stored rich text as plain text, or null when that would lose headings, images or formatting. */
export function contentToText(content: unknown): string | null {
  const blocks = contentToBlocks(content);
  if (!blocks || blocks.some((b) => b.type !== "text")) return null;
  return blocks.map((b) => (b.type === "text" ? b.text : "")).join("\n\n");
}

/**
 * A price as people type it: Arabic or Latin digits, "1,250" or "12٫5".
 * null = no price, undefined = not a price.
 */
export function parsePrice(input: string): number | null | undefined {
  const s = input
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/٫/g, ".")
    .replace(/[\s٬]|,(?=\d{3}(\D|$))/g, "");
  if (!s) return null;
  return /^\d+(\.\d{1,3})?$/.test(s) && Number(s) > 0 ? Number(s) : undefined;
}
