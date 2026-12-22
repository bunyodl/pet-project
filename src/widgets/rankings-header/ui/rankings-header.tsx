import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Text } from '@/shared/ui/text';

import type { RankingsKind } from '../types/rankings-kind.type';

const OPTIONS: { value: RankingsKind; label: string }[] = [
    { value: 'fans', label: 'Fans' },
    { value: 'fighters', label: 'Fighters' },
];

type RankingsHeaderProps = { active: RankingsKind };

export function RankingsHeader({ active }: RankingsHeaderProps) {
    const router = useRouter();

    return (
        <>
            <ScreenHeader
                backLabel="Explore"
                className="px-4"
                onBack={() => router.navigate(routes.explore.index)}
            />
            <View className="mt-3 gap-3 px-4">
                <Text
                    role="heading"
                    aria-level={1}
                    className="text-display font-semibold"
                >
                    Rankings
                </Text>
                <FeatureGate name="seasonLeaderboard">
                    <Tabs
                        variant="track"
                        value={active}
                        onValueChange={kind => {
                            if (kind === active) return;
                            router.replace(
                                kind === 'fans'
                                    ? routes.leaderboard
                                    : routes.rankings,
                            );
                        }}
                    >
                        <TabsList aria-label="Rankings type">
                            {OPTIONS.map(option => (
                                <TabsTrigger
                                    key={option.value}
                                    value={option.value}
                                    className="flex-1"
                                >
                                    {option.label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                </FeatureGate>
            </View>
        </>
    );
}
