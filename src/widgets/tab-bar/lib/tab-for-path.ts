import type { Href } from 'expo-router';

import type { TabHref } from '@/widgets/tab-bar/config/tabs';

import { routes } from '@/shared/config/routes';

const TAB_ROUTES: [TabHref, Href[]][] = [
    [routes.eventsHub, [routes.eventsHub, routes.event(''), routes.fight('')]],
    [
        routes.explore.index,
        [
            routes.explore.index,
            routes.fighter(''),
            routes.organization(''),
            routes.rankings,
            routes.leaderboard,
        ],
    ],
    [routes.me, [routes.me]],
];

const firstSegment = (path: string) => path.split('/')[1];

export function tabForPath(currentPath: string): TabHref | undefined {
    const path = currentPath.split('?')[0] ?? currentPath;
    if (path === routes.home) {
        return routes.home;
    }
    const segment = firstSegment(path);
    return TAB_ROUTES.find(([, hrefs]) =>
        hrefs.some(href => firstSegment(String(href)) === segment),
    )?.[0];
}
