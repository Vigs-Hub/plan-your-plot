# Project conventions

- Route the global chat menu's enquiry CTA to the existing `/request-assessment` page; reuse the hosted lead form so its submissions and notifications remain unchanged.
- Keep Bun regression tests in the root `tests/` directory; browser-source typechecking must not include test-runner-only imports.