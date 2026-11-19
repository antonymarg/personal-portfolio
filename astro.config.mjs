import { defineConfig, envField } from 'astro/config';
import icon from "astro-icon";
import netlify from "@astrojs/netlify";

export default defineConfig({
    site: 'https://antonismargaronis.com',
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
    integrations: [icon()],
});
