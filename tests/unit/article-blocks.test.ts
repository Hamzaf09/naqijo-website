import { describe, expect, it } from "vitest";
import { autoExcerpt, blocksToContent, contentToBlocks, type ArticleBlock } from "@/lib/article-blocks";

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
