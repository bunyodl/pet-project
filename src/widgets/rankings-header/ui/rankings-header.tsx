import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

import type { RankingsKind } from '../types/rankings-kind.type';
import { RankingsSegment } from './rankings-segment';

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
                    <RankingsSegment
                        active={active}
                        onSelect={kind =>
                            router.replace(
                                kind === 'fans'
                                    ? routes.leaderboard
                                    : routes.rankings,
                            )
                        }
                    />
                </FeatureGate>
            </View>
        </>
    );
}
