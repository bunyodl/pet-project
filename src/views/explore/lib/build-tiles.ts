import type { Href } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';

export type TileTone = 'navy' | 'ink' | 'soft' | 'surface';

export type ExploreTile = {
    key: string;
    label: string;
    sub: string;
    href: Href;
    tone: TileTone;
};

type TileCounts = {
    fighterCount: number | undefined;
    organizationCount: number | undefined;
};

export function buildTiles({
    fighterCount,
    organizationCount,
}: TileCounts): ExploreTile[] {
    const tiles: (ExploreTile & { enabled: boolean })[] = [
        {
            key: 'fighters',
            label: 'Fighters',
            sub:
                fighterCount === undefined
                    ? 'Browse profiles'
                    : `${fighterCount.toLocaleString('en-US')}+ profiles`,
            href: routes.explore.fighters,
            tone: 'navy',
            enabled: isFeatureEnabled('fighters'),
        },
        {
            key: 'organizations',
            label: 'Organizations',
            sub:
                organizationCount === undefined
                    ? 'Browse promotions'
                    : `${organizationCount.toLocaleString('en-US')} promotions`,
            href: routes.explore.organizations,
            tone: 'ink',
            enabled: isFeatureEnabled('organizations'),
        },
        {
            key: 'rankings',
            label: 'Rankings',
            sub: 'By weight class',
            href: routes.rankings,
            tone: 'soft',
            enabled: isFeatureEnabled('rankings'),
        },
        {
            key: 'events',
            label: 'Events',
            sub: 'By month & place',
            href: routes.explore.events,
            tone: 'surface',
            enabled: isFeatureEnabled('events'),
        },
    ];

    return tiles.filter(tile => tile.enabled);
}
