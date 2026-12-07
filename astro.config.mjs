import { defineConfig, envField } from 'astro/config';
import icon from "astro-icon";
import netlify from "@astrojs/netlify";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
    site: 'https://antonismargaronis.com',
    trailingSlash: 'always',
    adapter: netlify({ devFeatures: { edgeFunctions: false } }),
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'el'],
        routing: {
            prefixDefaultLocale: false,
        }
    },
    env: {
        schema: {
            RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
            CONTACT_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
            CONTACT_TO: envField.string({ context: 'server', access: 'secret', default: 'contact@antonismargaronis.com' }),
        },
    },
    integrations: [
        icon(),
        sitemap({
            i18n: { defaultLocale: 'en', locales: { en: 'en', el: 'el' } },
        }),
    ],
});
