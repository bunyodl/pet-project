import { env } from '@/shared/config/env';

export function isDevRoutesEnabled(): boolean {
    return __DEV__ || env.EXPO_PUBLIC_DEV_ROUTES;
}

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
