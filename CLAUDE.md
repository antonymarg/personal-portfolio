# antonismargaronis.com

Portfolio of Antonis Margaronis, Senior Frontend Engineer and trainer. Astro and TypeScript, in English and Greek. The README explains how the project is organised and how to run it.

## Before you finish

- `npm run check` and `npm run build` must pass.
- Look at the page you changed in both languages, on a phone width and on desktop.

## Code

- Keep it simple. If a teammate or an AI agent can't follow it, it's too complicated.
- Match the existing conventions: Astro components, scoped `<style>` blocks, TypeScript, imports through `@/`.
- Keep each change focused on the request.
- Only live content goes in `src`. No status or order flags, and no drafts or spare items.

## Languages

- Every page exists at `/` and at `/el/`, and both routes render the same component. The 404 page is one file that serves both.
- Get the language with `getLangFromUrl(Astro.url)`, and build internal links with `useTranslatedPath`.
- All copy goes through `t()` keys in `src/utils/translations.json`, in both languages. Don't add a second translation system. Talk titles stay in English.
- The Greek is a natural adaptation, not a literal translation.

## Content

- Never invent facts, quotes, numbers or links. Mark what is missing as `[NEEDED: ...]` and ask.
- Never publish the names or contact details of co-trainers or participants.
- Copy is concrete, warm and short. Professional first, funny second.

## Design

[docs/design-system.md](docs/design-system.md) is the source of truth. If a request conflicts with it, say so before deviating. In short:

- Dark mode only.
- Use the tokens in `global.css`. Derive lighter gold, borders and glow from `--primary` with `color-mix`.
- Gold is for emphasis and primary actions, about 5% of a screen.
- Square buttons, inputs and tags. Cards have one cut corner, at the top right.
- Icons that decorate content appear in one section per page.
- Only clickable things get a hover state. The same style applies on `:focus-visible`.
- Mobile first, with one breakpoint at 768px. The full menu opens from 1024px.
