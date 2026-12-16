import { DESCRIPTION_MAX, SEO_OVERRIDES, TITLE_MAX, seoDescription, seoTitle } from "@/lib/seoText";

describe("seoText", () => {
  it("keeps short titles on the brand template", () => {
    expect(seoTitle("Short title").metadata).toBe("Short title");
  });

  it("drops the brand suffix when it would push a title past the limit", () => {
    const t = "Real-Time Computer Vision for Poker Game-State Capture"; // 54 chars
    expect(seoTitle(t).metadata).toEqual({ absolute: t });
  });

  it("shortens very long titles at a natural break", () => {
    const t = "AI-Powered Document Processing: Automating Data Extraction at Scale";
    expect(seoTitle(t).metadata).toEqual({ absolute: "AI-Powered Document Processing" });
  });

  it("trims long descriptions to the limit", () => {
    const d = "word ".repeat(60).trim();
    const out = seoDescription(d);
    expect(out.length).toBeLessThanOrEqual(DESCRIPTION_MAX);
    expect(out.endsWith("…")).toBe(true);
  });

  it("every override fits the limits", () => {
    for (const [path, o] of Object.entries(SEO_OVERRIDES)) {
      if (o.title) expect(`${o.title} | SIRA`.length).toBeLessThanOrEqual(TITLE_MAX);
      if (o.description) {
        expect(o.description.length).toBeLessThanOrEqual(DESCRIPTION_MAX);
        expect(o.description.length).toBeGreaterThanOrEqual(70);
      }
      expect(seoTitle("x", path).text.length).toBeGreaterThan(0);
    }
  });
});
