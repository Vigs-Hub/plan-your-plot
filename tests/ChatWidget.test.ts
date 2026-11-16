import { describe, expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import ChatWidget from "../src/components/ChatWidget";

const sourceFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(tsx?|html)$/.test(path) ? [path] : [];
  });

describe("Public enquiry destinations", () => {
  test("the shared enquiry control reaches the existing form, not an external calendar", () => {
    const markup = renderToStaticMarkup(
      createElement(MemoryRouter, null, createElement(ChatWidget)),
    );
    const destinations = [...markup.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    expect(destinations).toContain("/request-assessment");
    expect(destinations.filter((destination) => destination.startsWith("http"))).toEqual([]);
  });

  test("public application sources expose no appointment calendar links or scheduling embeds", () => {
    const publicSources = [...sourceFiles("src"), "index.html"].map((path) => readFileSync(path, "utf8"));
    const calendarDestinations = publicSources.flatMap((source) =>
      [...source.matchAll(/https?:\/\/[^\s"'<>`]+/g)].map((match) => match[0]),
    ).filter((url) => /\/bookings(?:\/|\b)|calendly\.|calendar\.google\.|riley-baird/i.test(url));
    expect(publicSources.length).toBeGreaterThan(0);
    expect(calendarDestinations).toEqual([]);
  });
});