export const SESSION_COOKIE_NAME = '__Secure-greyball.session_token';

export type SessionCookieChange =
    | { kind: 'set'; cookie: string }
    | { kind: 'cleared' }
    | { kind: 'none' };

// A comma starts a new cookie only when a `name=` follows; the one in `Expires=Wed, 25 Nov 2026` does not.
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

export function readSessionCookieChange(headers: Headers): SessionCookieChange {
    let change: SessionCookieChange = { kind: 'none' };

    for (const setCookie of setCookieValues(headers)) {
        const [pair = '', ...attributes] = setCookie.split(';');
        const separator = pair.indexOf('=');
        if (separator < 0) {
            continue;
        }

        const name = pair.slice(0, separator).trim();
        if (name !== SESSION_COOKIE_NAME) {
            continue;
        }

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
