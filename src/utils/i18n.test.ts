import { describe, expect, it } from 'vitest';
import { getLangFromUrl, stripLang, ui, useTranslatedPath } from '@/utils/i18n';

describe('translations', () => {
    it('has the same keys in English and Greek', () => {
        expect(Object.keys(ui.el).sort()).toEqual(Object.keys(ui.en).sort());
    });
});

describe('language and paths', () => {
    it('reads the language from the URL', () => {
        expect(getLangFromUrl(new URL('https://example.com/el/about/'))).toBe('el');
        expect(getLangFromUrl(new URL('https://example.com/about/'))).toBe('en');
    });

    it('builds the matching path in the other language', () => {
        const translatePath = useTranslatedPath('en');

        expect(translatePath('/about', 'el')).toBe('/el/about/');
        expect(translatePath('/', 'el')).toBe('/el/');
        expect(translatePath(stripLang('/el/about/'), 'en')).toBe('/about/');
        expect(translatePath(stripLang('/el/'), 'en')).toBe('/');
    });
});
