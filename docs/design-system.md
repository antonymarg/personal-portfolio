# antonismargaronis.com: design system spec v1
 
From the design review chat. **Decided** means Antonis confirmed it. **Proposed** means recommended and awaiting sign-off. **[NEEDED]** marks missing input.
 
## 1. Principles
 
- Professional first, funny second. Gotham is a mood, not a mascot: the Batman layer stays at dial (a), with no DC assets. **Decided**
- Sharp and angular, with one signature shape: a single chamfered corner. **Decided**
- Sans-serif type only. Serif headings were tested and rejected as dated for an engineer, and flared faces (Federo, Marcellus) as too fantasy. **Decided**
- Dark mode only, no theme toggle. **Decided**
- Gold is light, not paint: use it for emphasis, hairlines, glow and primary actions, roughly 5% of any screen. **Proposed**
- Drama comes from scale contrast, tracking, light, shape and the art deco capitals in page titles, never from extra decoration.
## 2. Colour
 
Values verified in global.css:
 
| Token | Value | Use |
| --- | --- | --- |
| --bg-color | #101216 | Page background |
| --surface-color | #1A1D23 | Cards and bands |
| --text | #F7F5EE | Body text |
| --text-muted | #AFB4BF | Supporting text |
| --primary | #F4C444 | Gold accent |
| --link | #C5CBD4 | Links |
| --line | #3D424D | Hairlines |
| --danger | #FF8278 | Errors |
 
Proposed additions, all derived from --primary with no new hues:
 
- --primary-hover: `color-mix(in srgb, var(--primary), white 25%)` ≈ #F7D373 (candidate was #F8D36E; verify visually). Implemented.
- --primary-active: --primary mixed 12% toward --bg-color, for pressed buttons. Implemented.
- --on-primary: the page background colour, for text on gold.
- --border-accent, --border-accent-strong, --glow and --primary-tint: color-mix of --primary at about 15%, 40%, 15% and 12%.
- --surface-raised for elevation.
- --focus-ring: the primary colour.
- color-scheme: dark in :root, plus the color-scheme and theme-color meta tags.
Clean-up: unify the four yellows into #F4C444. Borders and glow currently use #F5C518 and the favicon uses #F2C144. The project brief's #F5C542 and #111317 were screenshot estimates, so the brief should be corrected to the values above.
 
Rules: no off-palette brand colours (the LinkedIn blue becomes a ghost button), and no large filled gold areas other than primary buttons.
 
To verify: the Home screenshot looked greyer than the other pages, so confirm there is a single background token.
 
## 3. Shape
 
- Radius: 0 for buttons, inputs and tags (no pills), and about 4px for cards. Remove the 48px, 1.5rem and pill radii. **Proposed**
- Chamfer: top-right corner only, on cards only (20px). Illustration slots are not chamfered. **Decided**
- Implementation: build the chamfer in two layers. The outer layer is filled with the border colour and clipped to the shape. The inner layer is the card background, inset by 1px and clipped with the cut reduced by about 0.59px, so the border follows the diagonal. It lives in Card.astro, not as a global utility.
- Borders are 1px hairlines in --line, with an accent border for emphasis. Form fields use a lighter mix of --line and --text-muted, because the edge of a field needs 3:1 contrast.
## 4. Typography
 
**Decided (2026-12-24):** Both languages should look alike, so they share the same rules. Headings: Josefin Sans 700 on English pages and Geom 700 on Greek pages, with the page title (h1) in capitals. All other text, buttons and menu included: DM Sans on English pages and Google Sans on Greek pages. The logo is DM Sans 700 in both.
 
- Greek: Josefin Sans and DM Sans have no Greek glyphs, so Greek pages switch both font tokens to Geom and Google Sans (`:root:lang(el)` in global.css). English words on Greek pages use them too, because mixing two fonts in one line looked uneven. On English pages the Greek font stays second in each token, for any Greek letters.
- Weights: Josefin Sans 700. DM Sans 400 for text, 500 for menu, buttons, tags and labels, and 700 for bold phrases, plus italic 400 for the subtitle jokes. Weight 300 was tried and felt too light. Geom and Google Sans follow the same weights.
- Eyebrows and labels: small uppercase text, tracked at about 0.12em, around 0.75rem, in gold or muted. They replace the large gold card titles. Keep the lang attribute correct so Greek uppercase handles accents properly.
- Scale: one definition site-wide, using clamp tokens. Display: min(12vw, clamp(2.5rem, 6vw, 4rem)). H1: min(8.75vw, clamp(2.25rem, 5vw, 3rem)), so the longest words fit a small phone. H2: clamp(1.75rem, 3.5vw, 2.25rem). H3: 1.25rem. Lead: clamp(1.125rem, 2vw, 1.25rem). Body: 1.0625rem. Small: 0.875rem. Eyebrow: 0.75rem. Body line-height 1.6, headings 1.15, and no description text tighter than 1.4. **Decided** (values for H2 and below agreed at implementation)
- Title capitals come from CSS (on `h1`, tracked at 0.02em), so the strings in translations.json stay in sentence case. All other headings are in sentence case: capitals felt heavy on the many smaller ones.
- No monospace font for now. Use tabular-nums for aligned numbers, and revisit a mono only if the finished pages feel flat. **Decided**
- Self-host the fonts (Fontsource or Astro font handling) instead of the Google @import, and limit weights and axes.
## 5. Layout and spacing
 
- A Container with a 1200px max width, a fluid gutter of clamp(1rem, 4vw, 4rem) and auto inline margins. Remove the page padding from body.
- A spacing scale of seven steps: --space-1 to --space-7 = 0.25, 0.5, 1, 2, 3, 5, 8rem. **Decided** Radius scale as in section 3.
- Mobile-first with a single breakpoint: `@media (min-width: 768px)`. The one exception is the menu, which opens in full from 1024px, because the Greek labels do not fit before that.
- Page headers are left-aligned, matching the Home hero.
## 6. Components
 
- **Container:** as above.
- **Button:** one component with primary, outline and ghost variants. It renders as a link or a button, is square, and has hover, active and focus-visible states.
- **Tag:** a rectangular, hairline-bordered tag that replaces the pills (hero badge, language chips, tech stack, pillars).
- **Card:** static by default. The hover lift and glow are reserved for cards that are actually clickable.
- **IllustrationSlot:** takes a `src` and an `alt`, and renders nothing without a `src`, so a page without a drawing is text only and its text takes the full width. With a `src` it fixes the frame: 4 / 3, a hairline border and the card radius. The drawing is the designer's call. Leave `alt` empty for a decorative drawing.
- **Eyebrow and section header:** the small uppercase tracked label above a heading.
- **Logo:** ANTONIS in gold and MARGARONIS in white, tracked at 0.02em, with a clear gap so it reads as two words. The AM monogram from the favicon is a candidate logomark.
## 7. Atmosphere (applied last, all optional)
 
- A soft gold radial glow high in the hero.
- A faint grain layer.
- A subtle shift from cooler steel at the top to near-black at the bottom.
- A skyline silhouette made of plain rectangles in the surface colour, as a footer or divider, with one or two windows lit gold. It is a natural easter egg candidate.
- None of these may reduce text contrast or get in the way of a skimming recruiter. Respect prefers-reduced-motion.
## 8. Page notes from the review
 
- **Home:** make the laptop versus flipchart choice the second act of the hero, as two large panels with their own treatment. The wording is Pick the flipchart (confirmed). The English and Greek strings in ui.ts still say sticky note and post-it, so they need updating. Add one quiet proof line under the CTAs, taken from the resume.
- **Who am I:** even out card heights per row, vertically centre or make sticky the bio next to the illustration, and remove hover glow from static cards.
- **Engineering:** replace the blue LinkedIn button, style the project buttons, swap the heart placeholders for monochrome tech logos, show the principles as a numbered row (01 to 04) without cards, and remove the duplicate subtitle. Remove GraphQL from the tech stack list (confirmed).
- **Greek pages:** EngineeringPage and ContactPage read the language from localStorage at build time and always render English. Switch them to getLangFromUrl, like the other pages.
- **Icons:** one section per page. On Engineering only the Selected work cards have them, on Trainings only the What I can run cards. Icons on every section felt childish. **Decided (2026-12-25, Trainings 2026-12-27)**

## 9. Interaction states
 
Only clickable things get a hover state, and each type gets its own treatment. **Proposed**
 
| Element | Hover treatment |
| --- | --- |
| Primary button | Fill goes from --primary to --primary-hover |
| Outline button | Border and text go to --primary-hover, with a faint --primary-tint fill |
| Ghost and icon buttons | Text goes to --primary, no fill |
| Nav links and the language toggle | Text brightens to --text and a thin gold underline appears; the active page keeps a thicker underline |
| Body text links | Colour goes from --link to --primary, with an underline |
| Clickable cards (project cards, Home panels) | Border goes to --border-accent-strong and the soft gold glow appears; the Home panels get the strongest version |
| Static cards (Who am I cards, pillars) | No hover state |
| Tags, illustration slots, logo | No hover state, unless a tag becomes a clickable filter |
 
Rules:
 
- Hover is a promise of interactivity: if it glows, it is clickable.
- Every hover style also applies on :focus-visible, together with the --focus-ring outline.
- Wrap hover styles in @media (hover: hover) so touch devices do not stay stuck in a hover state, and never show anything important only on hover.
- Transitions last 150 to 200ms on colour, border and shadow only, and movement is removed under prefers-reduced-motion.
## 10. Accessibility and code hygiene
 
- Add :focus-visible styles everywhere and prefers-reduced-motion handling for hover and overlay transitions.
- Replace duplicated IDs (logo-alternative, home-page-container, sketch, description-text) with classes.
- Scope the white-space: pre-line rule to a .multiline class instead of the universal selector.
- Remove the leftover theme script and the body transition, and use one breakpoint convention.
- Per-page titles and meta descriptions instead of one shared title.
## 11. Open items
 
- Resolved: no mono font for now.
- Confirm the lighter gold for hover (now derived, ≈ #F7D373) after seeing it in context.
- Resolved: the Home fork says Pick the flipchart.
- Illustration frame specs for the designer.
- GraphQL is removed (confirmed). Still to confirm: the rest of the tech stack list.
- Done: the corrected brief is drafted as Project Instructions v2. Paste it into the project instructions and add this spec to the project files.
 