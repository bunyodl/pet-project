export const SESSION_COOKIE_NAME = '__Secure-greyball.session_token';

export type SessionCookieChange =
    | { kind: 'set'; cookie: string }
    | { kind: 'cleared' }
    | { kind: 'none' };

/**
 * Splits several `Set-Cookie` values joined with commas (what iOS and the
 * fetch `Headers` polyfill hand to JS). A comma starts a new cookie only
 * when a `name=` follows; the one inside `Expires=Wed, 25 Nov 2026 ...`
 * is followed by a day number and a space instead.
 */
export function splitSetCookieHeader(value: string): string[] {
    return value
        .split(/,(?=\s*[^;,\s=]+=)/)
        .map(part => part.trim())
        .filter(Boolean);
}

function setCookieValues(headers: Headers): string[] {
    const list = headers.getSetCookie?.() ?? [];
    if (list.length > 0) {
        return list.flatMap(splitSetCookieHeader);
    }
    return splitSetCookieHeader(headers.get('set-cookie') ?? '');
}

/**
 * What the response does to the session cookie. Only the token cookie
 * counts: `session_data` (a 5-minute cache of the user) is dropped on
 * purpose. The last token cookie in the response wins.
 */
export function readSessionCookieChange(headers: Headers): SessionCookieChange {
    let change: SessionCookieChange = { kind: 'none' };

    for (const setCookie of setCookieValues(headers)) {
        const [pair = '', ...attributes] = setCookie.split(';');
        const separator = pair.indexOf('=');
        if (separator < 0) continue;

        const name = pair.slice(0, separator).trim();
        if (name !== SESSION_COOKIE_NAME) continue;

        const value = pair.slice(separator + 1).trim();
        const maxAge = attributes
            .map(attribute => attribute.trim().split('='))
            .find(([key]) => key?.toLowerCase() === 'max-age')?.[1];
        const expired = maxAge !== undefined && Number(maxAge.trim()) <= 0;

        change =
            value === '' || expired
                ? { kind: 'cleared' }
                : { kind: 'set', cookie: `${name}=${value}` };
    }

    return change;
}
