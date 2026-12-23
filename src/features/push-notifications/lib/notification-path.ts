import { resolveAppLink } from '@/shared/lib/app-link/resolve-app-link';

export const NOTIFICATION_URL_MAX_LENGTH = 512;

function pathnameOf(link: string): string {
    const [pathname = ''] = link.split(/[?#]/);
    return pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function inAppUrlOf(data: unknown): string | null {
    if (typeof data !== 'object' || data === null || !('url' in data)) {
        return null;
    }
    const { url } = data;
    const isInAppPath =
        typeof url === 'string' &&
        url.length <= NOTIFICATION_URL_MAX_LENGTH &&
        url.startsWith('/') &&
        !url.startsWith('//');
    return isInAppPath ? url : null;
}

export function resolveNotificationPath(data: unknown): string | null {
    const url = inAppUrlOf(data);
    if (url === null) {
        return null;
    }
    const route = resolveAppLink(url);
    return pathnameOf(route) === pathnameOf(url) ? route : null;
}
