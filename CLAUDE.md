# antonismargaronis.com
 
Portfolio site for Antonis Margaronis, Senior Frontend Engineer and Soft Skills Trainer. Astro 7 and TypeScript, English and Greek.
 
The goal: a visitor thinks "a dev and a trainer who balances both, a bit funny, but this site is professional as hell". Professional first, funny second. Primary audience is hiring managers for dev roles. The site doubles as proof of craft: accessible, fast, semantic, responsive.
 
## Source of truth
 
- `docs/design-system.md` is the design system spec: tokens, shape, type, components, interaction states, page notes. Follow it. If a request conflicts with it, say so and ask before deviating. Do not reopen settled decisions (shape, type, colour, interaction states).
- If something is missing (copy, dates, metrics, quotes, links), write `[NEEDED: ...]` and ask. Never invent facts, testimonials, quotes, metrics or project details.
## Commands
 
- `npm run dev`: dev server
- `npm run build`: production build. It must pass before you call a task done.
- `npm run preview`: serve the build
There is no lint or test script. Node `>=22.23.4`.
 
## Structure
 
- `src/pages/*.astro`: English routes. `src/pages/el/*.astro`: Greek mirror. Route files are thin wrappers: `PageLayout` plus one page component.
- `src/components/pages/*Page.astro`: page content. `src/components/*.astro`: shared components.
- `src/layouts/PageLayout.astro`: HTML shell.
- `src/i18n/ui.ts`: all UI strings (`en` and `el`). `src/i18n/utils.ts`: `getLangFromUrl`, `useTranslations`, `useTranslatedPath`.
- `src/styles/global.css`: tokens and global styles.
- `src/pages/xpence/`: privacy page for a separate app. Unrelated to the portfolio pages, leave it alone.
## i18n rules
 
- Routes: English at `/`, Greek at `/el/...` (`prefixDefaultLocale: false`).
- Get the language with `getLangFromUrl(Astro.url)`. Never use `getStoredLang()` (it reads localStorage at build time and always returns English). `EngineeringPage` and `ContactPage` still use it: fix them when you touch them.
- Every new string goes into both `en` and `el` in `ui.ts`, with dot-notation keys (`about.title`). The Greek is a natural adaptation, not a literal translation; jokes may need rewriting. If unsure of a natural Greek phrasing, use a `[NEEDED]` note.
- Use `useTranslatedPath` for internal links.
## Design rules (short version, details in the spec)
 
- Dark mode only. No theme toggle.
- Colour tokens: bg `#101216`, surface `#1A1D23`, text `#F7F5EE`, muted `#AFB4BF`, primary gold `#F4C444`, link `#C5CBD4`, line `#3D424D`, danger `#FF8278`. Derive lighter gold, borders and glow from `--primary` with `color-mix`. No other yellows, no off-palette brand colours.
- Gold is light, not paint: about 5% of a screen. No large filled gold areas except primary buttons.
- Shape: sharp and angular. Radius 0 on buttons, inputs and tags (no pills), about 4px on cards. One signature shape: a single chamfered top-right corner on cards, built in two layers so the border follows the diagonal (lives in `Card.astro`). Illustration slots are not chamfered.
- Type: Space Grotesk for headings, IBM Plex Sans for body and as the Greek fallback for headings (Space Grotesk has no Greek). No serif, no mono. Self-host fonts. Keep the `lang` attribute correct.
- Layout: `Container` (max 1200px, fluid gutter), mobile-first, one breakpoint at 768px, left-aligned page headers.
- Only clickable things get hover states. Every hover style also applies on `:focus-visible`, is wrapped in `@media (hover: hover)`, and respects `prefers-reduced-motion`.
- Classes, not duplicated IDs. Scope `white-space: pre-line` to a `.multiline` class.
- Illustrations are made by a designer. `IllustrationSlot` only fixes the frame (aspect ratio, hairline border, neutral dark placeholder).
- The Batman layer stays at dial (a): Gotham as mood (light, haze, skyline, angular geometry), never a mascot. No DC assets, logos or copyrighted imagery. Easter eggs come last and must never get in a skimmer's way.
## Content rules
 
- Official title everywhere: Senior Frontend Engineer.
- Trainings: show aggregate stats and short stories. Never publish co-trainer names or personal emails. Do not name clients; describe them generically.
- Testimonials come from Antonis only.
- Featured dev projects: a mobile app and this website. Company work only as NDA-safe case studies.
- Home fork wording: "Pick the laptop" (Engineering) and "Pick the flipchart" (Trainings). `ui.ts` still says sticky note and post-it and needs updating.
- GraphQL is not on the Engineering tech stack list.
- Humor is light and one step removed from the main message. If a joke could cost credibility with a hiring manager, cut it. Copy is concrete, warm and short, with no buzzword filler.
## How to work
 
- For anything beyond a small fix, show a short plan first and ask at most a few focused questions.
- Keep diffs focused on the request. Don't refactor unrelated files.
- Match existing conventions: Astro components, scoped `<style>`, TypeScript.
- When done, summarise what changed and how to verify it (build passes, check an `/el` page, check Rendered Fonts in DevTools for Greek headings).
 