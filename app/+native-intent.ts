import { resolveAppLink } from '@/shared/lib/app-link/resolve-app-link';

export function redirectSystemPath({ path }: { path: string }): string {
    try {
        return resolveAppLink(path);
    } catch {
        return '/';
    }
}
