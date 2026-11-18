import {
    readSessionCookieChange,
    SESSION_COOKIE_NAME,
} from '@/shared/lib/session/session-cookie';

// Fake values only; real cookies are never written into tests.
const TOKEN_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;
const EXPIRES = 'Expires=Wed, 25 Nov 2026 10:00:00 GMT';

describe('readSessionCookieChange', () => {
    it('finds the token cookie among several Set-Cookie headers', () => {
        const headers = new Headers();
        headers.append(
            'set-cookie',
            '__Secure-greyball.session_data=fake-data; Max-Age=300',
        );
        headers.append('set-cookie', `${TOKEN_COOKIE}; Path=/; HttpOnly`);

        expect(readSessionCookieChange(headers)).toEqual({
            kind: 'set',
            cookie: TOKEN_COOKIE,
        });
    });

    it('finds it in one comma-joined string that holds an Expires date', () => {
        const joined = [
            `__Secure-greyball.session_data=fake-data; Path=/; ${EXPIRES}`,
            `${TOKEN_COOKIE}; Path=/; ${EXPIRES}; Secure`,
        ].join(', ');

        expect(
            readSessionCookieChange(new Headers({ 'set-cookie': joined })),
        ).toEqual({ kind: 'set', cookie: TOKEN_COOKIE });
    });

    it('reports a cleared cookie for Max-Age=0 in any case', () => {
        const headers = new Headers({
            'set-cookie': `${SESSION_COOKIE_NAME}=; path=/; MAX-AGE=0`,
        });

        expect(readSessionCookieChange(headers)).toEqual({ kind: 'cleared' });
    });

    it('ignores a response without the token cookie', () => {
        const headers = new Headers({ 'set-cookie': 'other=1; Path=/' });

        expect(readSessionCookieChange(headers)).toEqual({ kind: 'none' });
    });
});
