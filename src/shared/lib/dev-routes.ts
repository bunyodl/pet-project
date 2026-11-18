import { env } from '@/shared/config/env';

/** The one switch for `app/dev/*`: dev builds, or the dev-routes setting. */
export function isDevRoutesEnabled(): boolean {
    return __DEV__ || env.EXPO_PUBLIC_DEV_ROUTES;
}

/**
 * Route file names of `app/dev` (`./kit-1.tsx`) as links, sorted by label.
 * Layout, index and `+` files are not routes to open.
 */
export function toDevRouteLinks(
    fileNames: string[],
): Array<{ href: string; label: string }> {
    return fileNames
        .map(fileName => fileName.replace(/^\.\//, '').replace(/\.tsx$/, ''))
        .filter(
            label =>
                label !== '_layout' &&
                label !== 'index' &&
                !label.startsWith('+'),
        )
        .map(label => ({ href: `/dev/${label}`, label }))
        .sort((a, b) => a.label.localeCompare(b.label));
}
