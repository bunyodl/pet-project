export function getSocialHandle(url: string): string {
    const { hostname, pathname } = new URL(url);
    const segment = pathname
        .split('/')
        .filter(Boolean)
        .at(-1)
        ?.replace(/^@/, '');

    return segment ? `@${segment}` : hostname.replace(/^www\./, '');
}
