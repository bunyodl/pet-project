import { useGlobalSearchParams, usePathname, useSegments } from 'expo-router';

export function useCurrentPath(): string {
    const pathname = usePathname();
    const params = useGlobalSearchParams();
    const segments: string[] = useSegments();

    const keysInPathname = new Set(
        segments.flatMap(segment => {
            const match = /^\[(?:\.\.\.)?(.+)\]$/.exec(segment);
            return match?.[1] ? [match[1]] : [];
        }),
    );

    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (keysInPathname.has(key) || value === undefined) {
            continue;
        }
        for (const item of Array.isArray(value) ? value : [value]) {
            search.append(key, item);
        }
    }

    const query = search.toString();
    return query ? `${pathname}?${query}` : pathname;
}
