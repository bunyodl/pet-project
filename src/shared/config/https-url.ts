// Patterns instead of z.url(): URL parsing accepts what these settings must
// not hold (a path on the origin, a query, user info, an upper-case host).
export const HTTPS_URL =
    /^https:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?::\d{1,5})?(?:\/[^\s?#]*)?$/;
export const HTTPS_ORIGIN =
    /^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d{1,5})?$/;

export function hostOf(url: unknown): string | undefined {
    return typeof url === 'string' ? HTTPS_URL.exec(url)?.[1] : undefined;
}
