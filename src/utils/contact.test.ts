import type { AstroGlobal } from 'astro';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HONEYPOT, LIMITS, handleContact, validate } from '@/utils/contact';

vi.mock('astro:env/server', () => ({
    RESEND_API_KEY: 'test-key',
    CONTACT_FROM: 'site@example.com',
    CONTACT_TO: 'inbox@example.com',
}));

const message = {
    name: 'Bruce',
    email: 'bruce@example.com',
    topic: 'hiring',
    message: 'We have a role for you.',
};

/** The parts of the Astro global that handleContact uses. */
function post(fields: Record<string, string>) {
    const url = new URL('https://example.com/contact/');
    return {
        url,
        request: new Request(url, { method: 'POST', body: new URLSearchParams(fields) }),
        response: { status: 200 },
        redirect: (location: string, status: number) =>
            new Response(null, { status, headers: { location } }),
    } as unknown as AstroGlobal;
}

describe('validate', () => {
    it('accepts a complete message', () => {
        expect(validate(message)).toEqual({});
    });

    it('requires every field', () => {
        expect(validate({ name: '', email: '', topic: '', message: '' })).toEqual({
            name: 'required',
            email: 'required',
            topic: 'required',
            message: 'required',
        });
    });

    it('rejects a wrong email, an unknown topic and a message that is too long', () => {
        const errors = validate({
            ...message,
            email: 'bruce@example',
            topic: 'other',
            message: 'a'.repeat(LIMITS.message + 1),
        });

        expect(errors).toEqual({ email: 'email', topic: 'topic', message: 'tooLong' });
    });
});

describe('handleContact', () => {
    const fetchMock = vi.fn<typeof fetch>();

    beforeEach(() => {
        fetchMock.mockResolvedValue(new Response('{}'));
        vi.stubGlobal('fetch', fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
        fetchMock.mockReset();
    });

    it('sends the message and redirects to the confirmation', async () => {
        const result = await handleContact(post(message), 'en');

        expect(result).toBeInstanceOf(Response);
        expect((result as Response).headers.get('location')).toBe('/contact/?sent=1#contact-status');

        const email = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
        expect(email).toMatchObject({ to: ['inbox@example.com'], reply_to: message.email });
        expect(email.text).toContain(message.message);
    });

    it('pretends to succeed when the spam trap is filled, and sends nothing', async () => {
        const result = await handleContact(post({ ...message, [HONEYPOT]: 'Spam Ltd' }), 'en');

        expect(result).toBeInstanceOf(Response);
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('sends nothing when a field is wrong', async () => {
        const result = await handleContact(post({ ...message, email: 'nope' }), 'en');

        expect(result).toMatchObject({ status: 'invalid', errors: { email: 'email' } });
        expect(fetchMock).not.toHaveBeenCalled();
    });

    it('keeps what the visitor wrote when sending fails', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});
        fetchMock.mockResolvedValue(new Response('down', { status: 500 }));

        const result = await handleContact(post(message), 'en');

        expect(result).toEqual({ status: 'failed', values: message });
    });
});
