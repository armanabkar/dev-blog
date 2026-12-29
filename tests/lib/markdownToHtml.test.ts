import { describe, expect, it } from "vitest";
import markdownToHtml from "@/lib/markdownToHtml";

describe("markdownToHtml", () => {
  it("renders headings and paragraphs", async () => {
    const html = await markdownToHtml("# Titel\n\nEin Absatz mit Ümläuten.");
    expect(html).toContain("<h1>Titel</h1>");
    expect(html).toContain("<p>Ein Absatz mit Ümläuten.</p>");
  });

  it("renders GitHub-flavored markdown tables", async () => {
    const html = await markdownToHtml(
      "| A | B |\n| - | - |\n| 1 | 2 |\n"
    );
    expect(html).toContain("<table>");
    expect(html).toContain("<td>1</td>");
  });

  it("highlights fenced code blocks with Prism", async () => {
    const html = await markdownToHtml(
      "```swift\nlet name = \"Welt\"\n```\n"
    );
    expect(html).toContain("language-swift");
    expect(html).toContain("token keyword");
  });
});
