# Project conventions

- Route the global chat menu's enquiry CTA to the existing `/request-assessment` page; reuse the hosted lead form so its submissions and notifications remain unchanged.
- Keep Bun regression tests in the root `tests/` directory; browser-source typechecking must not include test-runner-only imports.
- Share AppRoutes between BrowserRouter and StaticRouter; pre-render home, legal pages and the two planning articles with client-only chat, retaining the untouched assessment shell to preserve the hosted form.
- Keep route metadata and the WebSite/WebPage graph in src/lib/seo.ts, consumed by each page’s Helmet; mark static fallback tags with data-rh so client updates replace rather than duplicate them.
- Use an isolated production Vite SSR bundle in the build-only pre-render plugin with react-helmet-async bundled via ssr.noExternal for CommonJS interoperability, then remove only its temporary directory; hydrate only matching route markers to avoid incorrect fallback hydration.
- Generate each FAQ-bearing page’s FAQPage node from the exported visible FAQ array and force-mount answers with closed-state hiding; this keeps structured data and pre-rendered answers aligned without changing the accordion experience.
- Share the two planning articles’ frame, enquiry actions and force-mounted FAQ presentation in ReportArticle; keep each page’s copy and FAQ data in its route module to preserve page-specific metadata and content.
