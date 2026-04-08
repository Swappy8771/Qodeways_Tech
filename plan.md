# Qodeways Technology Website Plan

## Summary
- Build a 5-page marketing site (Home, Services, Portfolio, About, Contact) with a modern tech aesthetic using the current React + Tailwind + Router setup.
- Use the existing responsive header component and brand it as "Qodeways Technology".
- Provide full, production-ready copy across all sections.

## Key Changes
- Add pages under `src/pages`: Services, Portfolio, About, Contact.
- Update routing in `src/router/index.tsx` to include all five pages.
- Keep the header hover underline and responsive behavior.
- Home page sections: Hero, Services preview, Process, Portfolio highlights, Testimonials, Final CTA.
- Services page: service categories + optional tech stack.
- Portfolio page: case study grid with challenge/solution/outcome.
- About page: story, mission/values, leadership snapshot.
- Contact page: form UI + company info + optional map placeholder.

## Tests / Validation
- Manual QA in dev server:
  - All five routes load correctly.
  - Header nav and hover underline work on desktop and mobile.
  - Responsive layout across small/medium/large screens.
  - No console errors and links render correctly.

## Assumptions
- Keep the dark, modern header aesthetic site-wide.
- Copy is authored in-app unless provided later.
- Contact form is UI-only (no backend submission yet).
