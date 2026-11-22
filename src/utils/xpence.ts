import { CONTACT_EMAIL } from "@/utils/constants";
import type { Lang } from "@/utils/i18n";

export const XPENCE_ROUTES = {
    home: "/xpence",
    privacy: "/xpence/privacy",
    deleteUser: "/xpence/delete-user                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              ser",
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
