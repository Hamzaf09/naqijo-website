import { describe, expect, it } from "vitest";
import { autoExcerpt, blocksToContent, contentToBlocks, contentToText, parsePrice, type ArticleBlock } from "@/lib/article-blocks";

const blocks: ArticleBlock[] = [
  { type: "text", text: "سطر أول\n\nسطر ثانٍ" },
  { type: "heading", text: "عنوان" },
  { type: "image", mediaId: 7, url: "" },
  { type: "text", text: "خاتمة" },
];

describe("article blocks", () => {
  it("survive a save and reload unchanged", () => {
    expect(contentToBlocks(blocksToContent(blocks))).toEqual(blocks);
  });
  it("turn each typed line into a paragraph and ignore empty blocks", () => {
    const c = blocksToContent([{ type: "text", text: "أ\nب\n\n\nج" }, { type: "heading", text: " " }]);
    expect(c.root.children.map((n: { type: string }) => n.type)).toEqual(["paragraph", "paragraph", "paragraph"]);
    expect(blocksToContent([{ type: "text", text: "  \n " }])).toBeNull();
  });
  it("refuse content with formatting they cannot keep", () => {
    const c = blocksToContent([{ type: "text", text: "نص" }]);
    c.root.children[0].children[0].format = 1; // bold
    expect(contentToBlocks(c)).toBeNull();
    expect(contentToBlocks({ root: { children: [{ type: "list", children: [] }] } })).toBeNull();
  });
  it("cut the summary at a word", () => {
    const s = autoExcerpt([{ type: "text", text: "كلمة ".repeat(80) }]);
    expect(s.length).toBeLessThanOrEqual(161);
    expect(s.endsWith("كلمة…")).toBe(true);
  });
});

describe("product fields", () => {
  it("read prices the way people type them", () => {
    expect(["120", "١٢٠", "1,250", "١٬٢٥٠", "12٫5", " 95.750 "].map(parsePrice)).toEqual([120, 120, 1250, 1250, 12.5, 95.75]);
    expect(parsePrice(" ")).toBeNull();
    expect(["abc", "0", "-5", "12,5", "1.2.3"].map(parsePrice)).toEqual([undefined, undefined, undefined, undefined, undefined]);
  });
  it("offer rich text as plain text only when nothing is lost", () => {
    expect(contentToText(blocksToContent([{ type: "text", text: "أ\nب" }]))).toBe("أ\n\nب");
    expect(contentToText(null)).toBe("");
    expect(contentToText(blocksToContent(blocks))).toBeNull();
  });
});
