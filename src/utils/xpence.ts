import { CONTACT_EMAIL } from "@/utils/constants";
import type { Lang } from "@/utils/i18n";
import home from "@/assets/xpence/home.png";
import addRecord from "@/assets/xpence/addRecord.png";
import history from "@/assets/xpence/history.png";
import insights from "@/assets/xpence/insights.png";
import manageCategories from "@/assets/xpence/manageCategories.png";
import login from "@/assets/xpence/login.png";

/**
 * App screenshots in display order. `alt` is a translation key.
 * The Engineering project card shows the first three.
 */
export const XPENCE_SCREENSHOTS = [
    { src: home, alt: "xpence.screens.home" },
    { src: insights, alt: "xpence.screens.insights" },
    { src: history, alt: "xpence.screens.history" },
    { src: addRecord, alt: "xpence.screens.addRecord" },
    { src: manageCategories, alt: "xpence.screens.manageCategories" },
    { src: login, alt: "xpence.screens.login" },
] as const;

export const XPENCE_ROUTES = {
    home: "/xpence",
    privacy: "/xpence/privacy",
    deleteUser: "/xpence/delete-user",
} as const;

export const XPENCE_PLAY_BADGE_SRC: Record<Lang, string> = {
    en: "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    el: "https://play.google.com/intl/en_us/badges/static/images/badges/el_badge_web_generic.png",
};

export const mailto = (subject?: string, body?: string): string => {
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    // URLSearchParams encodes spaces as "+", which mail clients show literally
    const query = params.toString().replace(/\+/g, "%20");
    return `mailto:${CONTACT_EMAIL}${query ? `?${query}` : ""}`;
};
