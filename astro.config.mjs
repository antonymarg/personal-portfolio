import { defineConfig } from 'astro/config';
import icon from "astro-icon";

export default defineConfig({
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'el'],
        routing: {
            prefixDefaultLocale: false,
        }
    },
    integrations: [icon()],
});
