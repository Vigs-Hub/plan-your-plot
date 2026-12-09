# Booking-to-enquiry update

## Business details, IndexNow and keyword changes (unpublished)

- [x] Apply only the eleven requested contact, key-file, metadata and FAQ changes.
- [x] Add and run regression tests for the requested rules and full pre-render entry output; verify desktop/mobile FAQ behavior.
- [x] Confirm latest automatic check reports build OK and all three server-rendered pages have zero development attributes; leave unpublished.
- [ ] Inspect generated production dist — automatic checks do not expose dist locally and manual project builds are prohibited; the artifact-only regression test remains skipped.

- [x] Audit all public pages, shared controls, scripts and links for appointment booking.
- [x] Replace the global appointment CTA with an enquiry link to the existing form.
- [x] Verify all public pages and enquiry links on desktop and mobile, including third-party widgets.
- [x] Test existing enquiry form input and submission attempts; report limitations.
- [ ] Confirm successful enquiry delivery and notifications — blocked by GoHighLevel's Cloudflare anti-bot check in automated desktop/mobile tests; no success confirmation or notification inbox access.
- [x] Prepare changes for review without publishing; summarise updated pages and controls.

## Review summary

- Only the global chat menu had an appointment option. Replaced its booking URL and calendar icon with an enquiry link and mail icon, preserving its styling.
- Affected pages: Home, Request Assessment, Terms of Service, Privacy Policy and the not-found page.
- Audited all page components, header/footer, navigation, site scripts, form embed and both sales-chat options. No other appointment links, Riley calendars, scheduling embeds or booking popups found.
- All enquiry controls reached the existing hosted form on desktop and mobile; the original header, hero and lower-page assessment controls also passed click-through checks. Two automated safeguards passed.
- Design, branding, content, SEO, form embed, call link, sales chat, workflows and data were left unchanged. No publishing action taken.
- Existing unrelated issues observed: sales chat requires a second launcher click; the open chat menu overlays mobile page/form content until closed. These were not changed.

# Requested SEO corrections (unpublished)

- [x] Update four pages’ canonical, metadata and schema; preserve all visible content.
- [x] Remove OTTO only; preserve Clarity and GHL integrations.
- [x] Add the exact sitemap, robots directive and llms text; set en-AU.
- [x] Implement pre-rendering only home and legal pages with client-only chat and route-aware hydration.
- [x] Verify four pages’ browser metadata uniqueness, server rendering of three routes, zero server-render development attributes and nine passing regression tests; preserve protected content byte-for-byte.
- [ ] Inspect production dist files and exercise hydration against generated output — blocked because the automatic build reports build OK but exposes no dist folder, and manual project builds are prohibited in this environment. No production output file list or hydration verdict can be verified yet.
- Assessment raw HTML intentionally remains the untouched shell with no canonical, following items 1 and 9c; its own metadata and canonical are verified after JavaScript runs. This cannot also satisfy item 7’s raw-HTML canonical requirement.

## Pre-render build failure (unpublished)

- [x] Fix the server bundle's CommonJS interoperability for react-helmet-async without changing dependency versions.
- [x] Run existing regression tests (9 passed) and check the automatic build result (build OK at 2026-11-30T04:01:08Z); do not publish.

## December 9 articles, assets and page-speed update (unpublished)
- [x] Add both exact-copy articles, route metadata, FAQ graphs and pre-render routes.
- [x] Add home FAQ links, footer links, sitemap and llms entries.
- [x] Install supplied assets, local fonts, responsive hero and deferred chat loader; preserve protected content.
- [x] Run regression tests (29 passed, one artifact-only test skipped) and desktop/mobile article, FAQ, table, asset and enquiry checks.
- [x] Verify automatic build reports build OK; prepare one requested-change commit on main without publishing.
- [ ] Inspect actual production dist and verify production hydration — automatic checks expose no dist locally and manual project builds are prohibited; direct server-render and browser checks passed instead.
