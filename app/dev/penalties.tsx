import { useLocalSearchParams, useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PenaltyIntroView } from '@/views/penalty-intro';
import { PenaltyPickView } from '@/views/penalty-pick';
import { PenaltyRecapScreen } from '@/views/penalty-recap';
import { PenaltyResultsScreen } from '@/views/penalty-results';

import {
    buildNightBreakdown,
    missedPickBanner,
    NightBreakdown,
    PenaltyRiskRow,
    settleNight,
    TierFloorMarker,
} from '@/features/xp-penalties';

import {
    PENALTIES,
    PENALTIES_AT_FLOOR,
} from '@/shared/api/mock/penalties/penalties-data';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Progress } from '@/shared/ui/progress';
import { Text } from '@/shared/ui/text';

const SCREENS = ['intro', 'pick', 'results', 'results-floor', 'recap'] as const;

type Params = { screen?: string; event?: string; fight?: string };

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Pieces() {
    const { standing, night } = PENALTIES;
    const picks = settleNight({ ...night, tier: standing.tier });
    const banners = [
        missedPickBanner({ isUnderdogPick: false, xpEarned: -2 }),
        missedPickBanner({ isUnderdogPick: true, xpEarned: 0 }),
    ];

    return (
        <>
            <Section title="Predict sheet · risk row">
                <PenaltyRiskRow
                    tier="Contender"
                    underdog={false}
                    minXp={10}
                    maxXp={15}
                />
                <PenaltyRiskRow
                    tier="Contender"
                    underdog
                    minXp={10}
                    maxXp={20}
                />
            </Section>
            <Section title="My Predictions · badge and floor marker">
                {banners.map(banner => (
                    <Text key={banner.message} className="text-body">
                        {`${banner.message} · ${banner.badge}`}
                    </Text>
                ))}
                <View className="gap-2">
                    <Progress value={69} aria-label="Level progress" />
                    <TierFloorMarker tier="Contender" level={11} />
                </View>
            </Section>
            <Section title="Recap · net XP">
                <NightBreakdown breakdown={buildNightBreakdown(picks)} />
            </Section>
        </>
    );
}

function Menu({ query }: { query: string }) {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 32,
            }}
        >
            <Text className="text-page-title font-semibold">XP penalties</Text>
            <Text className="text-caption text-text-muted">
                {
                    'The pick screen needs ?event=<slug>&fight=<id> of an open fight.'
                }
            </Text>
            <View className="gap-2">
                {SCREENS.map(screen => (
                    <Button
                        key={screen}
                        variant="outline"
                        onPress={() =>
                            router.push(
                                routes.fromPath(
                                    `/dev/penalties?screen=${screen}${query}`,
                                ),
                            )
                        }
                    >
                        {screen}
                    </Button>
                ))}
            </View>
            <Pieces />
        </ScrollView>
    );
}

export default function PenaltiesDev() {
    const { screen, event, fight } = useLocalSearchParams<Params>();
    const fightId = Number(fight);

    if (screen === 'intro') return <PenaltyIntroView />;
    if (screen === 'pick') {
        return (
            <PenaltyPickView
                eventSlug={event}
                fightId={Number.isInteger(fightId) ? fightId : undefined}
                tier="Contender"
            />
        );
    }
    if (screen === 'results')
        return <PenaltyResultsScreen penalties={PENALTIES} />;
    if (screen === 'results-floor') {
        return <PenaltyResultsScreen penalties={PENALTIES_AT_FLOOR} />;
    }
    if (screen === 'recap') return <PenaltyRecapScreen penalties={PENALTIES} />;

    const query = event && fight ? `&event=${event}&fight=${fight}` : '';
    return <Menu query={query} />;
}
