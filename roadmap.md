# Booking-to-enquiry update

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