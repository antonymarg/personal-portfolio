export const THEME_KEY = 'theme';
export const LANG_KEY = 'language';

export type Theme = 'light' | 'dark';
export type Language = 'en' | 'el';

export const getStoredTheme = (): Theme => {
    if (typeof window === 'undefined') return 'light';
    const stored = localStorage.getItem(THEME_KEY) as Theme;
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const setStoredTheme = (theme: Theme) => {
    localStorage.setItem(THEME_KEY, theme);
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
};

export const getStoredLang = (): Language => {
    if (typeof window === 'undefined') return 'en';
    return (localStorage.getItem(LANG_KEY) as Language) || 'en';
};

export const setStoredLang = (lang: Language) => {
    localStorage.setItem(LANG_KEY, lang);
};