# antonismargaronis.com

The code behind [antonismargaronis.com](https://antonismargaronis.com), the portfolio of Antonis Margaronis, Senior Frontend Engineer and soft skills trainer.

The site has two paths. Pick the laptop for engineering, or pick the flipchart for trainings. It is in English and Greek, and it also hosts the pages for [XPence](https://antonismargaronis.com/xpence/), a budgeting app for Android.

## Stack

- [Astro](https://astro.build) and TypeScript, with plain scoped CSS and no UI framework
- [Netlify](https://www.netlify.com) for hosting, and [Resend](https://resend.com) for the contact form emails
- Fonts served from the site itself through [Fontsource](https://fontsource.org)

## How it works

- **Static by default.** Every page is built ahead of time, except Contact, which runs on the server so the form can post back to it.
- **Little JavaScript.** The browser scripts only open the mobile menu and move focus to the contact form's confirmation. The form works without JavaScript.
- **Two languages, one set of pages.** Each route in `src/pages` has a Greek twin in `src/pages/el`. Both render the same component, which gets its language from the URL and its text from `translations.json`.
- **Design tokens.** Colours, type and spacing are CSS variables in `global.css`. The reasons behind them are in the [design system spec](docs/design-system.md).

## Run it locally

You need Node 22.23.4 or newer.

```sh
npm install
npm run dev
```

The site runs at `localhost:4321`. The contact form works without any setup: in development, messages are printed in the terminal instead of being sent.

| Command | What it does |
| :-- | :-- |
| `npm run dev` | Starts the dev server |
| `npm run check` | Checks the types |
| `npm test` | Runs the tests |
| `npm run build` | Builds the site into `dist/` |

To send real emails, set these environment variables:

| Variable | Value |
| :-- | :-- |
| `RESEND_API_KEY` | API key from Resend |
| `CONTACT_FROM` | Sender address, on a domain verified in Resend |
| `CONTACT_TO` | Where messages go. Optional, defaults to the public contact address |

## Where things are

```text
src/
├── pages/              Routes: English at the root, Greek in el/
├── layouts/            Page shells for the portfolio and for XPence
├── components/         Shared building blocks: Button, Card, Navigation
│   └── pages/          The content of each page
├── styles/             Design tokens, global styles and fonts
└── utils/              Translations, contact form logic, links
```

## Built with AI

I built this site with Claude Code. The architecture, the decisions and the taste are mine.
