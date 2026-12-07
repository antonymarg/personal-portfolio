import translations from '@/utils/translations.json';

export const languages = {
    en: 'English',
    el: 'Ελληνικά',
} as const;

export const defaultLang = 'en';

export const ui = translations;

export type Lang = keyof typeof ui;

export function getLangFromUrl(url: URL): Lang {
    const [, lang] = url.pathname.split('/');
    if (lang in ui) return lang as Lang;
    return defaultLang;
}

export function useTranslations(lang: Lang) {
    return function t(key: keyof typeof ui[typeof defaultLang]): string {
        return ui[lang][key] || ui[defaultLang][key];
    };
}

export function stripLang(pathname: string): string {
    return pathname.replace(/^\/el(?=\/|$)/, '') || '/';
}

export function useTranslatedPath(lang: Lang) {
    return function translatePath(path: string, targetLang: Lang = lang): string {
        const cleanPath = path.replace(/^\/|\/$/g, '');
        const prefix = targetLang === defaultLang ? '' : `/${targetLang}`;
        return `${prefix}/${cleanPath ? `${cleanPath}/` : ''}`;
    };
}
