import type { TabHref } from '@/widgets/tab-bar/config/tabs';

const TAB_PREFIXES: [TabHref, string[]][] = [
    ['/events-hub', ['/events-hub', '/events', '/fights']],
    [
        '/explore',
        [
            '/explore',
            '/fighters',
            '/organizations',
            '/rankings',
            '/leaderboard',
        ],
    ],
    ['/me', ['/me']],
];

export function tabForPath(currentPath: string): TabHref | undefined {
    const path = currentPath.split('?')[0] ?? currentPath;
    if (path === '/') return '/';
    return TAB_PREFIXES.find(([, prefixes]) =>
        prefixes.some(
            prefix => path === prefix || path.startsWith(`${prefix}/`),
        ),
    )?.[0];
}
