import { useGlobalSearchParams, usePathname, useSegments } from 'expo-router';

export function useCurrentPath(): string {
    const pathname = usePathname();
    const params = useGlobalSearchParams();
    const segments: string[] = useSegments();

    // Dynamic segments such as [eventSlug] are already in the pathname.
    const dynamicKeys = new Set(
        segments.flatMap(segment => {
            const match = /^\[(?:\.\.\.)?(.+)\]$/.exec(segment);
            return match?.[1] ? [match[1]] : [];
        }),
    );

    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (dynamicKeys.has(key) || value === undefined) continue;
        for (const item of Array.isArray(value) ? value : [value]) {
            search.append(key, item);
        }
    }

    const query = search.toString();
    return query ? `${pathname}?${query}` : pathname;
}
