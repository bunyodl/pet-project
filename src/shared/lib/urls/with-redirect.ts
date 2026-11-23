import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';

/**
 * `target` with `?redirect=<currentPath>`, or `target` alone when that would
 * lead home anyway.
 */
export function withRedirect(target: string, currentPath: string): string {
    const normalizedCurrentPath = currentPath.startsWith('/')
        ? currentPath
        : `/${currentPath}`;
    if (normalizedCurrentPath === '/') {
        return target;
    }

    const separator = target.includes('?') ? '&' : '?';
    const encodedRedirect = encodeURIComponent(normalizedCurrentPath);

    return `${target}${separator}${AUTH_REDIRECT_QUERY_PARAM}=${encodedRedirect}`;
}
