import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import FAQ, { faqs } from "../src/components/FAQ";
import WhoIsThisFor from "../src/components/WhoIsThisFor";
import PrivacyPolicy from "../src/pages/PrivacyPolicy";
import TermsOfService from "../src/pages/TermsOfService";
import ChatWidget from "../src/components/ChatWidget";
import { HelmetProvider } from "react-helmet-async";
import { pageMetadata, pageSchema } from "../src/lib/seo";
import { render, routes } from "../src/entry-server";

function sources(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? sources(join(directory, entry.name)) :
      /\.(tsx?|css)$/.test(entry.name) ? [readFileSync(join(directory, entry.name), "utf8")] : [],
  );
}
function markup(component: Parameters<typeof createElement>[0]) {
  return renderToStaticMarkup(createElement(HelmetProvider, null,
    createElement(MemoryRouter, null, createElement(component))));
}
const unescape = (value: string) => value.replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"');

describe("Eleven requested business-detail and SEO changes", () => {
  test("1: both legal pages show the corrected email", () => {
    for (const component of [PrivacyPolicy, TermsOfService]) {
      expect(markup(component)).toContain("office@vigsprojectmanagement.com.au");
    }
    expect(sources("src").join("\n")).not.toContain("vigspm");
  });
  test("2: no unconfirmed ABN placeholder remains in src", () => {
    expect(sources("src").join("\n")).not.toContain("ABN to be confirmed");
    for (const component of [PrivacyPolicy, TermsOfService]) expect(markup(component)).toContain("Vigs Project Management");
  });
  test("3: every source tel link and the Call Now destination uses the new number", () => {
    const links = [...sources("src").join("\n").matchAll(/tel:[^\s"'<>]+/g)].map(match => match[0]);
    expect(links.length).toBeGreaterThan(0);
    expect(links.every(link => link === "tel:+61489901297")).toBe(true);
    expect(markup(ChatWidget)).toContain('href="tel:+61489901297"');
    expect(sources("src").join("\n")).not.toMatch(/0450|\+61450/);
  });
  test("4: IndexNow key file contains only the exact key line", () => {
    expect(readFileSync("public/5e5cbaf13b89c08ee28b12495ee2eaf3.txt", "utf8")).toBe("5e5cbaf13b89c08ee28b12495ee2eaf3");
  });
  test("5: home title changes while description and canonical stay unchanged", () => {
    expect(pageMetadata["/"]).toEqual({
      url: "https://www.buildingclaritypack.com.au/",
      title: "Property Development Feasibility Report | Building Clarity Pack",
      description: "Know what you can build before you spend on architects. A site feasibility pack covering planning controls, constraints, geotechnical and services checks.",
    });
  });
  test("6: server-rendered audience H2 has the new heading and styled Everyone", () => {
    expect(markup(WhoIsThisFor)).toContain('Property Development Feasibility for <span class="italic">Everyone</span>');
  });
  test("7: the exact two FAQ entries precede all six original entries", () => {
    expect(faqs).toHaveLength(8);
    expect(faqs.slice(0, 2)).toEqual([
      { question: "What can I build on my land?", answer: "It depends on your site's planning controls, overlays and constraints. Your Site Feasibility & Protection Pack shows the realistic yield, height limits and design options your site can support, based on actual planning controls, not assumptions or guesswork, along with practical architect concept options and what councils will actually support." },
      { question: "Can I build a duplex on my land?", answer: "That depends on your site's planning controls, overlays, easements, services and buildability. The pack maps every overlay, setback, easement and heritage consideration, identifies geotechnical issues, service clashes and flood zones, and gives you yield ranges (not fantasy numbers) and what councils will actually support, so you know before you spend on design." },
    ]);
    expect(faqs.slice(2).map(faq => faq.question)).toEqual([
      "What exactly is included in a Site Feasibility Pack?", "How long does it take to receive my report?",
      "Do I need this if I already have an architect?", "What areas do you cover?",
      "Can this replace a full planning application?", "What if my site has no major constraints?",
    ]);
  });
  test("8: server-rendered FAQ includes a normal subdivision link after the accordion", () => {
    const html = markup(FAQ);
    expect(html).toContain("Thinking of subdividing your property? Visit");
    expect(html).toContain('href="https://www.subdivisionhelp.com.au/"');
    expect(html).not.toContain("nofollow");
    expect(html.indexOf("Thinking of subdividing")).toBeGreaterThan(html.indexOf(faqs[7].question));
  });
  test("9: FAQPage matches supplied FAQ text and is omitted when no FAQ data is supplied", () => {
    const graph = pageSchema(pageMetadata["/"], faqs)["@graph"];
    expect(graph.slice(0, 2)).toEqual(pageSchema(pageMetadata["/"])["@graph"]);
    expect(graph[2]).toEqual({ "@type": "FAQPage", mainEntity: faqs.map(faq => ({
      "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })) });
    for (const route of ["/privacy-policy", "/terms-of-service", "/request-assessment"] as const) {
      expect(pageSchema(pageMetadata[route])["@graph"].map(node => node["@type"])).toEqual(["WebSite", "WebPage"]);
    }
  });
  test("10: raw server HTML contains every closed FAQ question and answer", () => {
    const html = unescape(markup(FAQ).replace(/<[^>]+>/g, ""));
    for (const faq of faqs) {
      expect(html).toContain(faq.question);
      expect(html).toContain(faq.answer);
    }
    expect(html).not.toContain("data-lov-id");
    expect(markup(FAQ).match(/role="region"/g)).toHaveLength(8);
    expect(markup(FAQ).match(/data-state="open"/g)).toBeNull();
  });
  test("11: assessment metadata uses exact requested values", () => {
    expect(pageMetadata["/request-assessment"]).toEqual({
      url: "https://www.buildingclaritypack.com.au/request-assessment",
      title: "Request a Site Assessment | Building Clarity Pack",
      description: "Request a site assessment for your Site Feasibility & Protection Pack. Our team will be in touch within 24 hours to discuss your site. Flat-fee entry service.",
    });
  });
});

test("pre-render entry produces complete home content, matching schema and zero development attributes", () => {
  const result = render("/");
  const html = unescape(result.html.replace(/<[^>]+>/g, ""));
  for (const faq of faqs) { expect(html).toContain(faq.question); expect(html).toContain(faq.answer); }
  expect(html).toContain("Property Development Feasibility for");
  expect(result.html).toContain('href="https://www.subdivisionhelp.com.au/"');
  const scripts = result.helmet?.script.toString() ?? "";
  const json = [...scripts.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  expect(json).toHaveLength(1);
  expect(JSON.parse(json[0][1])).toEqual(pageSchema(pageMetadata["/"], faqs));
  expect(routes).toEqual(["/", "/privacy-policy", "/terms-of-service", "/property-development-feasibility-report", "/can-i-build-a-duplex-on-my-land-nsw"]);
  for (const route of routes) expect(render(route).html).not.toContain("data-lov-id");
});

// Also validate actual generated artifacts whenever the automatic build exposes dist locally.
test.skipIf(!existsSync("dist/index.html"))("generated home HTML includes FAQ answers, heading, link and one matching schema", () => {
  const html = unescape(readFileSync("dist/index.html", "utf8"));
  const text = html.replace(/<[^>]+>/g, "");
  for (const faq of faqs) { expect(text).toContain(faq.question); expect(text).toContain(faq.answer); }
  expect(html).toContain("Property Development Feasibility for");
  expect(html).toContain('href="https://www.subdivisionhelp.com.au/"');
  const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  expect(scripts).toHaveLength(1);
  expect(JSON.parse(scripts[0][1])).toEqual(pageSchema(pageMetadata["/"], faqs));
  for (const path of ["dist/index.html", "dist/privacy-policy/index.html", "dist/terms-of-service/index.html", "dist/request-assessment/index.html"]) {
    expect(readFileSync(path, "utf8")).not.toContain("data-lov-id");
  }
  expect(readFileSync("dist/request-assessment/index.html", "utf8")).not.toContain("data-prerendered-route");
});