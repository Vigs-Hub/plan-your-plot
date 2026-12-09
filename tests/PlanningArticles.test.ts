import { describe, expect, test } from "bun:test";
import { pageMetadata, pageSchema } from "../src/lib/seo";
import { feasibilityFaqs } from "../src/pages/PropertyDevelopmentFeasibilityReport";
import { duplexFaqs, duplexRules } from "../src/pages/CanIBuildADuplexNSW";
import { render, routes } from "../src/entry-server";

describe("Planning articles", () => {
  for (const [route, faqs] of [
    ["/property-development-feasibility-report", feasibilityFaqs],
    ["/can-i-build-a-duplex-on-my-land-nsw", duplexFaqs],
  ] as const) {
    test(`${route} owns its canonical, pre-render entry and eight-question FAQ graph`, () => {
      const page = pageMetadata[route];
      expect(page.url).toBe(`https://www.buildingclaritypack.com.au${route}`);
      expect(routes).toContain(route);
      expect(faqs).toHaveLength(8);
      const graph = pageSchema(page, faqs)["@graph"];
      expect(graph.slice(0, 2)).toEqual(pageSchema(page)["@graph"]);
      expect(graph[2]).toEqual({ "@type": "FAQPage", mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })) });
      const result = render(route);
      const scripts = result.helmet?.script.toString() ?? "";
      const match = scripts.match(/<script[^>]*>([\s\S]*?)<\/script>/);
      expect(match).not.toBeNull();
      if (!match) throw new Error("Missing page schema");
      expect(JSON.parse(match[1])).toEqual(pageSchema(page, faqs));
    });
  }
});

describe("Supplied NSW comparison rules", () => {
  test("zones differ by approval pathway", () => {
    expect(duplexRules[0]).toEqual(["Where it applies", "R1, R2, R3 and RU5 zones, where the council's LEP permits dual occupancies", "R1, R2, R3 and R4 zones (where permitted) inside a low and mid-rise housing area"]);
  });
  test("lot minimum defaults to 400 m² for the code and is 450 m² for housing areas", () => {
    expect(duplexRules[1]).toEqual(["Minimum lot size", "The LEP minimum for dual occupancies, or 400 m² if the LEP sets none", "450 m²"]);
  });
  test("code width is 15 m with the stated 12 m access exception; housing area width is 12 m", () => {
    expect(duplexRules[2]).toEqual(["Minimum lot width", "15 m at the building line, or 12 m where the only vehicle access is from a secondary road, parallel road or lane", "12 m"]);
  });
  test("height limits are 8.5 m and 9.5 m", () => {
    expect(duplexRules[3]).toEqual(["Maximum building height", "8.5 m", "9.5 m"]);
  });
  test("floor space uses the supplied code formula and 0.65:1 area ratio", () => {
    expect(duplexRules[4]).toEqual(["Floor space", "Maximum gross floor area: 25% of the lot area plus 300 m² for lots of 400 m² to 2,000 m²; 800 m² for lots over 2,000 m²", "Maximum floor space ratio 0.65:1"]);
  });
  test("each pathway requires one parking space per dwelling", () => {
    expect(duplexRules[5]).toEqual(["Car parking", "At least 1 off-street space for each dwelling", "1 space per dwelling"]);
  });
});