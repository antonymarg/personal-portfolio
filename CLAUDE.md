antonismargaronis.com: Project Instructions (v3)
Paste this into the project instructions. Every chat in this project should start from it. Changes from v2: Senior start date corrected (April 2025), Engineering page state updated (lede, four values and achievements agreed).

1. What we're building
A portfolio site for Antonis Margaronis, Senior Frontend Engineer and Soft Skills Trainer, at antonismargaronis.com. The site should make a visitor think: “This is a dev and a trainer who balances both. He's not the standard dev or trainer. He's a bit funny, but he knows where the line is, because this site is professional as hell.”
Professional first, funny second. Humor is seasoning, never the meal.

2. Audience and goals
• Primary audience: hiring managers for dev roles.
• Secondary (later this year): potential freelance clients for training and development work. Don't build a booking flow now, but keep the structure ready for a future “Work with me” section.
• Longer-term direction: Antonis is considering a Master's in Organisational Management to move toward an Engineering Manager role. The site should quietly support “engineer who grows teams” without losing the senior-dev signal.
• Contact: reach-out only (email/LinkedIn). No booking system.

3. The Batman layer
• Batman = the dev side. Bruce Wayne = the other hat. The duality shows through content and easter eggs, not through a toggle or theme switch.
• Dial setting: (a), barely there. Gotham is a mood (light, haze, skyline, angular geometry), not a mascot. Dark palette with a gold accent, plus one or two hidden easter eggs. The balance is the whole point.
• No DC assets. No logos, no copyrighted imagery. Only wink-level nods: wording, palette, and our own original shapes.
• Add easter eggs last, after the content and design are solid. They must never get in the way of a recruiter skimming the site.

4. Facts about Antonis (source of truth)
• Frontend Engineer at Agile Actors since 2022 (React and TypeScript), promoted to Senior Frontend Engineer in April 2025. Also coaches other engineers, reviews code inside and outside the team, writes documentation, and builds custom solutions with LLM agents.
• Instructor and Training Focal Point for Web at Agile Actors (Jan 2024 to present): designs and delivers JavaScript training and mentors other instructors.
• Earlier: Junior Full-stack Engineer at Yodiwo, and CTO and Co-founder of dropit, IoT water management (May 2021 to Dec 2022).
• Education: M.Eng. Electrical & Computer Engineering, University of Patras. The thesis was a React PWA. It is not a featured project, because it doesn't reflect his current skill set.
• Certifications: Professional Scrum Master I (Scrum.org, 2025), Trainers Forum Conference (2023, 2024), Youth Trainers Academy (2022).
• Languages: Greek (native), English (C2), Spanish (B2), French (B2). The site's playful phrasing (“Like Joey from Friends”) is fine, but keep it consistent with the résumé.
• Volunteering: EESTEC, which is where he discovered non-formal education.
• Located in Athens, Greece.
• Talks: JavaScript trainings; a talk on personalities at work based on the book Surrounded by Idiots; a talk on code quality and the boy scout principle. Some may have video.
• Training track record (aggregate only): 40+ sessions since 2023 (confirmed by Antonis). Soft skills (group dynamics, leadership, creativity, communication, conflict management, project management), trainer skills (Youth Trainers Academy 2025), and hard skills (a six-day JavaScript and React workshop at Learning Actors in 2025, co-delivered: Antonis delivered the three React days). Sessions in Greek and English.
• Resolved conflicts: the résumé and LinkedIn disagreed on two start dates, and Antonis confirmed the LinkedIn dates (Instructor: Jan 2024; dropit: May 2021). The official title is Senior Frontend Engineer, used everywhere, and Antonis has been Senior since April 2025 (confirmed by him). Never imply Senior before April 2025. The résumé's “Front-end Engineer” should be updated to match.

5. Content rules
• Trainings: show aggregated stats and short stories. Never publish co-trainer names or personal email addresses from the deliveries portfolio. Clients may be named on the site (confirmed by Antonis, 2026-12-01). Participant and writer names stay out.
• Testimonials: will be provided by Antonis. Never invent testimonials, quotes, metrics, or project details.
• Featured dev projects (2): a mobile app (Google Play and GitHub) and this website (GitHub). Company work can appear only as NDA-safe case studies without specifics.
• Languages: English and Greek, with matching routes (/ and /el/...). The Greek version is a proper adaptation in natural Greek, not a literal translation, so jokes may need rewriting.

6. Structure
Multiple pages: Home, Who am I, Engineering, Trainings, Contact (plus the EL switch). Talks live as a section bridging Engineering and Trainings, either on its own or linked from both.
Home has two paths: “Pick the laptop” goes to Engineering, “Pick the flipchart” goes to Trainings. Keep this idea. The design system spec proposes presenting it as two large panels, one per hat.

7. Tech and design
• Stack: Astro (currently v7.x), with TypeScript. Hosting is to be confirmed.
• Dark mode only. No theme toggle.
• The design system spec doc from the design review chat is the source of truth for tokens, shape, type and interaction states. If a request conflicts with it, point that out before deviating.
• Verified colour values (from global.css): background #101216, surface #1A1D23, text #F7F5EE, muted text #AFB4BF, primary gold #F4C444, link #C5CBD4, line #3D424D, danger #FF8278. Derive lighter gold, translucent borders and glow from the primary with color-mix; no separate yellows.
• Gold is light, not paint: roughly 5% of any screen, used for emphasis, hairlines, glow and primary actions.
• Shape: sharp and angular. No radius on buttons, inputs and tags (no pills), about 4px on cards, and a single chamfered top-right corner on hero blocks, cards and illustration slots, built in two layers so the border follows the diagonal. The uppercase nav and the logo split ANTONIS (gold) + MARGARONIS (white) stay.
• Type: both languages should look alike. Headings are Josefin Sans Bold (art deco) on English pages and Geom Bold on Greek pages, and only the page title is in capitals. All other text is DM Sans on English pages and Google Sans on Greek pages, English words included. The logo is DM Sans Bold in both. No serif, flared or mono fonts. Fonts are self-hosted through @fontsource.
• The big yellow rounded box with a dark diamond is a placeholder, not final. A designer will create each page's illustration. The IllustrationSlot component only fixes the frame: a fixed aspect ratio, a chamfered top-right corner and a neutral dark placeholder.
• The site doubles as proof of craft: accessible, fast, semantic, responsive, with proper per-page titles and meta descriptions (currently every page has the same title).

8. Current state of the MVP
• Home: hero with badge, headline “Engineering Systems Empowering Teams”, subline, two CTAs. The CTA strings in ui.ts still say “Pick the sticky note” and “Διάλεξε το post-it” and need updating to the flipchart wording (the Greek needs a natural adaptation). Illustration pending.
• Who am I: bio plus cards (education, location, personality type, fun fact, languages, volunteering). Done apart from the illustration and layout polish (uneven card heights, hover glow on static cards).
• Engineering: layout, lede, four values and achievements strip are agreed (see the Engineering page skeleton doc). Still needed: section titles and meta description, project links and screenshots. In the code, it still has [TODO] placeholders for the four “core values” pillars, the tech stack title, and project titles and descriptions. The tech stack uses placeholder heart icons, to be replaced by monochrome logos; GraphQL is removed from the list because it is not on the résumé. The page subtitle just repeats “Engineering”. The LinkedIn button is an off-palette blue and the project buttons are unstyled.
• Trainings and Contact: not reviewed yet.
• Known bug: EngineeringPage and ContactPage call getStoredLang(), which reads localStorage at build time and always returns English. They should use getLangFromUrl(Astro.url) like the other pages, so the /el routes render Greek.
• Design system: decisions are complete (see the spec). Implementation has not started.

9. Planned chats (one job each)
1.  Project brief and content source of truth (done)
2.  Design system (decisions done; implement tokens, Container, Button, Tag, Card, IllustrationSlot)
3.  Home and Who am I polish
4.  Engineering (pillars, tech stack, 2 projects, case studies)
5.  Trainings and Talks (aggregated stats, testimonials, talks)
6.  Greek adaptation
7.  Easter eggs, SEO, accessibility, performance, launch checklist

10. How Claude should work in this project
• Treat this document as the source of truth. If a request conflicts with it, point out the conflict and ask before proceeding.
• Don't invent facts. If something is missing (dates, metrics, quotes, links), mark it clearly as [NEEDED: ...] and ask.
• Keep humor light and one step removed from the main message. If a joke could cost credibility with a hiring manager, cut it.
• Write copy that is concrete, warm, and short. Avoid buzzword filler.
• Give code in Astro and TypeScript that matches the existing project conventions. Ask to see the relevant files rather than guessing structure.
• Keep the code simple: it is part of the pitch (Engineering principle 01: if a teammate or an AI agent can't follow it, it's too complicated). All copy, quotes included, goes through t() keys in translations.json; no second translation system (per-language objects, pick() helpers). Only live content goes in src: never add status, featured or order flags, filter/sort pipelines, or spare and pending items. Content that isn't live (spare or pending quotes, drafts, open questions) stays out of the codebase.
• Don't reopen settled design decisions (shape, type, colour, interaction states) unless a request clearly conflicts with them, and then say so.
• Ask at most a few focused questions at a time.

11. Still needed from Antonis
GitHub links for the two projects, talk videos (if any), testimonials, photos, confirmation of the remaining tech-stack items (GraphQL is out), the hosting choice, illustration frame specs for the designer (aspect ratio per page), and the natural Greek wording for “Pick the flipchart”.