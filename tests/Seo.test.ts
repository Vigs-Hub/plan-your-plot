import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import ClientOnly from "../src/components/ClientOnly";
import { pageMetadata, pageSchema } from "../src/lib/seo";

describe("Requested SEO rules", () => {
  const destinations = [
    ["/", "https://www.buildingclaritypack.com.au/"],
    ["/request-assessment", "https://www.buildingclaritypack.com.au/request-assessment"],
    ["/privacy-policy", "https://www.buildingclaritypack.com.au/privacy-policy"],
    ["/terms-of-service", "https://www.buildingclaritypack.com.au/terms-of-service"],
  ] as const;
  for (const [route, canonical] of destinations) {
    test(`${route} has the requested self canonical`, () => {
      expect(pageMetadata[route].url).toBe(canonical);
    });
  }
  test("the sitemap retains four destinations and adds both articles with their change date", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    expect([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1])).toEqual([...destinations.map(([, url]) => url), "https://www.buildingclaritypack.com.au/property-development-feasibility-report", "https://www.buildingclaritypack.com.au/can-i-build-a-duplex-on-my-land-nsw"]);
    expect([...sitemap.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(match => match[1])).toEqual([...Array(4).fill("2026-11-30"), "2026-12-09", "2026-12-09"]);
  });
  test("schema references VIGS without adding business or contact data", () => {
    for (const page of Object.values(pageMetadata)) {
      const schema = pageSchema(page);
      expect(schema["@graph"].map(node => node["@type"])).toEqual(["WebSite", "WebPage"]);
      expect(schema["@graph"][1].url).toBe(page.url);
      expect(schema["@graph"][1].publisher["@id"]).toBe("https://www.vigsprojectmanagement.com.au/#Organization");
      const forbidden = /"(?:telephone|email|address|abn|review|aggregateRating)"/i;
      expect(forbidden.test(JSON.stringify(schema))).toBe(false);
    }
  });
  test("client-only children never execute during server rendering", () => {
    let rendered = false;
    function Child() { rendered = true; return null; }
    renderToString(createElement(ClientOnly, null, createElement(Child)));
    expect(rendered).toBe(false);
  });
});