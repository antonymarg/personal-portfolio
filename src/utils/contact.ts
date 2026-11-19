import type { AstroGlobal } from 'astro';
import { CONTACT_FROM, CONTACT_TO, RESEND_API_KEY } from 'astro:env/server';

export const TOPICS = ['hiring', 'training', 'hello'] as const;
export type Topic = (typeof TOPICS)[number];

export const LIMITS = { name: 100, email: 254, message: 5000 } as const;

/** Name of the hidden spam trap. Real people leave it empty. */
export const HONEYPOT = 'company';

export type Field = 'name' | 'email' | 'topic' | 'message';
export type FieldError = 'required' | 'email' | 'tooLong' | 'topic';

export interface ContactValues {
    name: string;
    email: string;
    topic: string;
    message: string;
}

export type ContactState =
    | { status: 'idle' }
    | { status: 'sent' }
    | { status: 'invalid'; values: ContactValues; errors: Partial<Record<Field, FieldError>> }
    | { status: 'failed'; values: ContactValues };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_SUBJECT: Record<Topic, string> = {
    hiring: 'Hiring / a role',
    training: 'Training or workshop',
    hello: 'Just saying hi',
};

function read(form: FormData, key: string): string {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim() : '';
}

export function validate(values: ContactValues): Partial<Record<Field, FieldError>> {
    const errors: Partial<Record<Field, FieldError>> = {};

    if (!values.name) errors.name = 'required';
    else if (values.name.length > LIMITS.name) errors.name = 'tooLong';

    if (!values.email) errors.email = 'required';
    else if (values.email.length > LIMITS.email) errors.email = 'tooLong';
    else if (!EMAIL_RE.test(values.email)) errors.email = 'email';

    if (!values.topic) errors.topic = 'required';
    else if (!TOPICS.includes(values.topic as Topic)) errors.topic = 'topic';

    if (!values.message) errors.message = 'required';
    else if (values.message.length > LIMITS.message) errors.message = 'tooLong';

    return errors;
}

async function send(values: ContactValues & { topic: Topic }, lang: string): Promise<boolean> {
    const singleLine = (s: string) => s.replace(/[\r\n]+/g, ' ');
    const subject = `[Site] ${TOPIC_SUBJECT[values.topic]}: ${singleLine(values.name)}`;
    const text = [
        `From: ${values.name} <${values.email}>`,
        `Topic: ${TOPIC_SUBJECT[values.topic]}`,
        `Page language: ${lang}`,
        '',
        values.message,
    ].join('\n');

    if (!RESEND_API_KEY || !CONTACT_FROM) {
        if (import.meta.env.DEV) {
            console.info('[contact] Resend not configured; message logged instead of sent:\n', subject, '\n', text);
            return true;
        }
        console.error('[contact] RESEND_API_KEY or CONTACT_FROM is missing.');
        return false;
    }

    try {
        const res = await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${RESEND_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                from: CONTACT_FROM,
                to: [CONTACT_TO],
                reply_to: values.email,
                subject,
                text,
            }),
        });
        if (!res.ok) {
            console.error('[contact] Resend responded', res.status, await res.text());
            return false;
        }
        return true;
    } catch (error) {
        console.error('[contact] Resend request failed', error);
        return false;
    }
}

/**
 * Runs in the contact page frontmatter. Returns a Response (redirect after a
 * successful POST) or the state the page should render.
 */
export async function handleContact(Astro: AstroGlobal, lang: string): Promise<Response | ContactState> {
    if (Astro.request.method !== 'POST') {
        return Astro.url.searchParams.get('sent') === '1' ? { status: 'sent' } : { status: 'idle' };
    }

    let form: FormData;
    try {
        form = await Astro.request.formData();
    } catch {
        Astro.response.status = 400;
        return { status: 'idle' };
    }

    const successUrl = `${Astro.url.pathname}?sent=1#contact-status`;

    // Bots that fill the trap get the normal success redirect and nothing is sent.
    if (read(form, HONEYPOT)) return Astro.redirect(successUrl, 303);

    const values: ContactValues = {
        name: read(form, 'name'),
        email: read(form, 'email'),
        topic: read(form, 'topic'),
        message: read(form, 'message'),
    };

    const errors = validate(values);
    if (Object.keys(errors).length > 0) {
        Astro.response.status = 400;
        return { status: 'invalid', values, errors };
    }

    const ok = await send(values as ContactValues & { topic: Topic }, lang);
    if (!ok) {
        Astro.response.status = 502;
        return { status: 'failed', values };
    }

    return Astro.redirect(successUrl, 303);
}
