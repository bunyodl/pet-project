import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';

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
