antonismargaronis.com: Project Instructions (v4)
Paste this into the project instructions. Every chat in this project should start from it. The repo's CLAUDE.md is the same text. Changes from v3: the live site is the source of truth for copy and numbers; section 8 rewritten to match the code as of 2026-12-01; clients may be named; Greek voice rules added; hosting decided (Netlify); Greek copy pass done with Antonis.

1. What we're building
A portfolio site for Antonis Margaronis, Senior Frontend Engineer and Soft Skills Trainer, at antonismargaronis.com. The site should make a visitor think: “This is a dev and a trainer who balances both. He's not the standard dev or trainer. He's a bit funny, but he knows where the line is, because this site is professional as hell.”
Professional first, funny second. Humor is seasoning, never the meal.

2. Audience and goals
• Primary audience: hiring managers for dev roles.
• Secondary (later this year): potential freelance clients for training and development work. Don't build a booking flow now, but keep the structure ready for a future “Work with me” section.
• Longer-term direction: Antonis is considering a Master's in Organisational Management to move toward an Engineering Manager role. The site should quietly support “engineer who grows teams” without losing the senior-dev signal.
• Contact: reach-out only. A simple form (delivered by Resend), plus email, LinkedIn and GitHub. No booking system.

3. The Batman layer
• Batman = the dev side. Bruce Wayne = the other hat. The duality shows through content and easter eggs, not through a toggle or theme switch.
• Dial setting: (a), barely there. Gotham is a mood (light, haze, skyline, angular geometry), not a mascot. Dark palette with a gold accent, plus one or two hidden easter eggs. The balance is the whole point.
• No DC assets. No logos, no copyrighted imagery. Only wink-level nods: wording, palette, and our own original shapes.
• Add easter eggs last, after the content and design are solid. They must never get in the way of a recruiter skimming the site.
• English is the face of the site. In Greek, keep a Batman reference only where it works naturally in Greek (for example the bio line); otherwise write a different joke or none.

4. Facts about Antonis (source of truth)
• Frontend Engineer at Agile Actors since 2022 (React and TypeScript), promoted to Senior Frontend Engineer in April 2025. Also coaches other engineers, reviews code inside and outside the team, writes documentation, and builds custom solutions with LLM agents.
• Instructor and Training Focal Point for Web at Agile Actors (Jan 2024 to present): designs and delivers JavaScript training and mentors other instructors.
• Earlier: Junior Full-stack Engineer at Yodiwo, and CTO and Co-founder of dropit, IoT water management (May 2021 to Dec 2022).
• Education: M.Eng. Electrical & Computer Engineering, University of Patras. The thesis was a React PWA. It is not a featured project, because it doesn't reflect his current skill set.
• Certifications: Professional Scrum Master I (Scrum.org, 2025), Trainers Forum Conference (2023, 2024), Youth Trainers Academy (2022).
• Languages: Greek (native), English (C2), Spanish (B2), French (B2). The site's playful phrasing (“Like Joey from Friends”) is fine, but keep it consistent with the résumé.
• Volunteering: EESTEC, which is where he discovered non-formal education.
• Located in Athens, Greece.
• Talks: JavaScript trainings; “Unlocking Team Personalities” (personalities at work, based on the book Surrounded by Idiots, Aug 2024); “Scout's Honour: Clean Code Edition” (code quality and the boy scout principle, Jun 2025). Some may have video.
• Training track record (aggregate only), as shown on the site: 40+ sessions since 2023, 150+ hours of delivery, two languages (Greek and English). Soft skills (group dynamics, leadership, creativity, communication, conflict management, project management), trainer skills (Youth Trainers Academy 2025), and hard skills (a six-day JavaScript and React workshop at Learning Actors in 2025, co-delivered: Antonis delivered the three React days).
• Resolved conflicts: the résumé and LinkedIn disagreed on two start dates, and Antonis confirmed the LinkedIn dates (Instructor: Jan 2024; dropit: May 2021). The official title is Senior Frontend Engineer, used everywhere, and Antonis has been Senior since April 2025 (confirmed by him). Never imply Senior before April 2025. The résumé's “Front-end Engineer” should be updated to match.

5. Content rules
• The live site is the source of truth for copy and numbers. If a project doc disagrees with the live site, update the doc, not the site (unless Antonis says otherwise).
• Trainings: show aggregated stats and short stories. Never publish co-trainer names, participant or writer names, or personal email addresses from the deliveries portfolio. Clients may be named on the site (confirmed by Antonis, 2026-12-01), with one exception: the creative thinking student programme and its partners (Eurobank, Linq). Antonis has no approval from the organisers yet, so it stays generic (“a corporate-backed student programme”, quote attribution “Participant, creative thinking workshop for students”) until they answer.
• Testimonials: provided by Antonis, never invented. Only quotes that are live on the page exist in the repo; spares stay out.
• Project docs: “Trainings page spec for Claude Code”, “Trainings page skeleton”, “Contact page skeleton” and “Engineering page skeleton” describe the pages as built (2026-12-01). The Trainings change lists v2 and v3 and “Trainings testimonials - handwritten notes” are historical records; where they differ from the site, the site wins.
• Featured dev projects (2): a mobile app (Google Play and GitHub) and this website (GitHub). Company work can appear only as NDA-safe case studies without specifics.
• Languages: English and Greek, with matching routes (/ and /el/..., including /xpence/delete-user and /el/xpence/delete-user). The Greek version is a proper adaptation in natural Greek, not a literal translation, so jokes may need rewriting.
• Greek voice (agreed with Antonis, 2026-12-01): write the way he talks. Short, simple sentences, no gerund-heavy marketing phrasing. Polite plural that is friendly, not formal (“Στείλτε μου μήνυμα να τα πούμε”, not “Παρακαλούμε…”). First person singular when he talks about his own work, team plural (“θα καθίσουμε να το συζητήσουμε”) when talking about work with others. Keep English terms where he says them (trainer, session, review, workflow, front-end), but not everywhere. Warm, a little self-deprecating, honest, why before what. Do not put words in his mouth: reuse his phrases, and flag anything new.
• Talk titles and technical headings that are titles stay in English. The Greek name of the Engineering page is «Προγραμματισμός»; “laptop” stays in English in headings and eyebrows, and the home CTA reads «Διαλέξτε το λάπτοπ» / «Διαλέξτε το flipchart».

6. Structure
Multiple pages: Home, Who am I, Engineering, Trainings, Contact (plus the EL switch), and a small XPence microsite (home, privacy, delete-user). Talks live as a section on the Trainings page and are also mentioned on Engineering.
Home has two paths: “Pick the laptop” goes to Engineering, “Pick the flipchart” goes to Trainings.

7. Tech and design
• Stack: Astro 7.x with TypeScript, Netlify adapter. Hosting: Netlify (decided). Contact form: server-side validation, honeypot, Resend delivery; the API key lives in a Netlify environment variable.
• Dark mode only. No theme toggle.
• docs/design-system.md is the source of truth for tokens, shape, type and interaction states. If a request conflicts with it, point that out before deviating.
• Verified colour values (from global.css): background #101216, surface #1A1D23, text #F7F5EE, muted text #AFB4BF, primary gold #F4C444, link #C5CBD4, line #3D424D, danger #FF8278. Derive lighter gold, translucent borders and glow from the primary with color-mix; no separate yellows.
• Gold is light, not paint: roughly 5% of any screen, used for emphasis, hairlines, glow and primary actions.
• Shape: sharp and angular. No radius on buttons, inputs and tags (no pills), about 4px on cards, and a single chamfered top-right corner on hero blocks, cards and illustration slots, built in two layers so the border follows the diagonal. The uppercase nav and the logo split ANTONIS (gold) + MARGARONIS (white) stay.
• Type: Space Grotesk for headings and IBM Plex Sans for body text, self-hosted through @fontsource. Greek headings fall back to IBM Plex Sans Bold (Space Grotesk has no Greek glyphs). No serif and no mono font.
• Illustrations: a designer will create each page's illustration. The IllustrationSlot component only fixes the frame: a fixed aspect ratio (4/3 is a stand-in), a chamfered top-right corner and a neutral dark placeholder.
• The site doubles as proof of craft: accessible, fast, semantic, responsive, with proper per-page titles and meta descriptions.

8. Current state (2026-12-01)
• Built: Home, Who am I, Engineering, Trainings, Contact (working form), and the XPence microsite, in EN and EL, with per-page titles and meta descriptions. The design system is implemented (tokens, Container, Button, Tag, Card, IllustrationSlot, fonts). Strings live in src/utils/translations.json and are read through t().
• Greek: every string on Home, About, Engineering, Trainings and Contact was reviewed with Antonis and rewritten in his voice (PR #2). Not yet reviewed with him: the XPence strings and the contact form error messages.
• Not done: illustrations (waiting for the designer); easter eggs (including the contact “signal” beam); SEO basics (canonical, hreflang and OG tags on PageLayout, sitemap, robots.txt, 404 page, OG image); accessibility and performance pass; a hosted CV (CV_URL is a Google Drive link and the résumé still says “Front-end Engineer”); retake the site screenshot after the illustrations land; confirm the Resend sender and domain records in production.
• Known gap: the Trainings CTAs link to /contact without preselecting “Training or workshop” (the form does not read ?topic=training).
• Open design polish: uneven card heights on Who am I, hover glow on static cards.

9. Planned chats (one job each)
1. Project brief and content source of truth (done)
2. Design system (done)
3. Home and Who am I polish (done, except illustrations)
4. Engineering (done)
5. Trainings and Talks (done)
6. Greek adaptation (done, except XPence and form errors)
7. Easter eggs, SEO, accessibility, performance, launch checklist (open)
8. Illustrations, when the designer delivers

10. How Claude should work in this project
• Treat this document as the source of truth. If a request conflicts with it, point out the conflict and ask before proceeding.
• Don't invent facts. If something is missing (dates, metrics, quotes, links), mark it clearly as [NEEDED: ...] and ask.
• Keep humor light and one step removed from the main message. If a joke could cost credibility with a hiring manager, cut it.
• Write copy that is concrete, warm, and short. Avoid buzzword filler.
• Give code in Astro and TypeScript that matches the existing project conventions. Ask to see the relevant files rather than guessing structure.
• Keep the code simple: it is part of the pitch (Engineering principle 01: if a teammate or an AI agent can't follow it, it's too complicated). All copy, quotes and talk titles included, goes through t() keys in translations.json; no second translation system (per-language objects, pick() helpers). Only live content goes in src: never add status, featured or order flags, filter/sort pipelines, or spare and pending items. Content that isn't live (spare or pending quotes, drafts, open questions) stays out of the codebase.
• Don't reopen settled design decisions (shape, type, colour, interaction states) unless a request clearly conflicts with them, and then say so.
• Ask at most a few focused questions at a time. When reviewing Greek strings with Antonis, show a handful at a time and say which ones he never said himself.

11. Still needed from Antonis
Illustration frame specs for the designer (aspect ratio per page), the organisers' answer on naming the creative thinking programme (Eurobank, Linq) and using their quotes, confirmation that Holiday Extras may be named, talk videos (if any), photos, the Resend sender address, and the résumé update to “Senior Frontend Engineer”.
