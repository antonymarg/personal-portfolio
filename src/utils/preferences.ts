export const LANG_KEY = 'language';

export type Language = 'en' | 'el';

export const getStoredLang = (): Language => {
    if (typeof window === 'undefined') return 'en';
    return (localStorage.getItem(LANG_KEY) as Language) || 'en';
};

export const setStoredLang = (lang: Language) => {
    localStorage.setItem(LANG_KEY, lang);
};