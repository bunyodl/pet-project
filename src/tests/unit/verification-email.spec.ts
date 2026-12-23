import { sendVerificationEmail as sendAfterSignUp } from '@/features/auth-sign-up/api/send-verification-email';
import { resendVerificationEmail } from '@/features/auth-verify-email/api/resend-verification-email';
import { verifyEmail } from '@/features/auth-verify-email/api/verify-email';
import { sendVerificationEmail as sendFromSecurity } from '@/features/security-settings/api/send-verification-email';

import { env } from '@/shared/config/env';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { endSession, getSessionCookie, setSessionCookie } from '@/shared/lib/session/session-store';

import { mockApi } from '@/tests/mocks/mock-api';

// Fake values only.
const STORED_COOKIE = `${SESSION_COOKIE_NAME}=fake-stored.fake-signature`;
const LINK_COOKIE = `${SESSION_COOKIE_NAME}=fake-link.fake-signature`;

beforeEach(async () => {
    await endSession();
});

describe('verification mail senders', () => {
    it.each([
        ['after sign up', () => sendAfterSignUp('ace@example.com')],
        ['resend', () => resendVerificationEmail('ace@example.com')],
        ['security settings', () => sendFromSecurity('ace@example.com')],
    ])('%s sends the website as the only callback', async (_name, send) => {
        const api = mockApi().on('POST', '/auth/send-verification-email', {
            json: { status: true },
        });

        await send();

        const [call] = api.callsTo('POST', '/auth/send-verification-email');
        const { callbackURL } = (call?.body ?? {}) as { callbackURL: string };
        expect(new URL(callbackURL).protocol).toBe('https:');
        expect(new URL(callbackURL).origin).toBe(env.EXPO_PUBLIC_WEB_ORIGIN);
    });
});

describe('opening a verify link', () => {
    it('sends no session cookie and keeps none from the answer', async () => {
        await setSessionCookie(STORED_COOKIE);
        const api = mockApi()
            .on('GET', '/auth/verify-email', {
                json: { status: true },
                headers: { 'set-cookie': `${LINK_COOKIE}; Path=/; Max-Age=604800` },
            })
            .on('POST', '/auth/sign-out', { json: { success: true } });

        await verifyEmail('fake-token');

        const [verify] = api.callsTo('GET', '/auth/verify-email');
        expect(verify?.headers.get('Cookie')).toBeNull();
        expect(await getSessionCookie()).toBe(STORED_COOKIE);
        const [signOut] = api.callsTo('POST', '/auth/sign-out');
        expect(signOut?.headers.get('Cookie')).toBe(LINK_COOKIE);
    });
});
