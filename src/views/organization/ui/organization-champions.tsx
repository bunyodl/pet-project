import { View } from 'react-native';

import type { OrganizationChampion } from '@/shared/api/mock/organization-roster/organization-roster';
import { Typography } from '@/shared/ui/typography-comp';

import { ChampionRow } from './champion-row';

type OrganizationChampionsProps = {
    champions: OrganizationChampion[];
};

export function OrganizationChampions({
    champions,
}: OrganizationChampionsProps) {
    if (champions.length === 0) return null;

    return (
        <View className="gap-1 px-4 pt-8">
            <Typography
                variant="section"
                role="heading"
                aria-level={2}
                className="mb-2"
            >
                Current Champions
            </Typography>
            {champions.map(champion => (
                <ChampionRow key={champion.slug} champion={champion} />
            ))}
        </View>
    );
}
