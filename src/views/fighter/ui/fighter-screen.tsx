import { RefreshControl, ScrollView } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { FighterHero } from '@/widgets/fighter-hero';
import { FighterHistory } from '@/widgets/fighter-history';
import { FighterOverview } from '@/widgets/fighter-overview';
import { FighterRecordCard } from '@/widgets/fighter-record-card';
import { FighterStats } from '@/widgets/fighter-stats';

import { useRecordRecentView } from '@/features/recently-viewed';

import type { FighterDetailsResponse } from '@/entities/fighter';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { pickMainRecord } from '../lib/pick-main-record';
import { useFighterTab } from '../model/hooks/use-fighter-tab';
import { FighterTabs } from './fighter-tabs';

type FighterScreenProps = {
    details: FighterDetailsResponse;
    refetch: () => Promise<unknown>;
};

export function FighterScreen({ details, refetch }: FighterScreenProps) {
    const { fighterProfile, fightingRecords } = details;
    const record = pickMainRecord(fightingRecords);
    const { tab, setTab } = useFighterTab();
    const { guard, sheetProps } = useAuthGate();
    const { refreshing, onRefresh } = usePullToRefresh(refetch);
    useRecordRecentView({
        kind: 'fighter',
        slug: fighterProfile.slug,
        name: fighterProfile.fullName,
    });

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <FighterHero
                    profile={fighterProfile}
                    record={record}
                    guard={guard}
                />
                <FighterRecordCard record={record} />
                <FighterTabs
                    tab={tab}
                    onTabChange={setTab}
                    panels={{
                        overview: (
                            <FighterOverview
                                details={details}
                                record={record}
                            />
                        ),
                        fights: (
                            <FighterHistory details={details} record={record} />
                        ),
                        stats: <FighterStats record={record} />,
                    }}
                />
            </ScrollView>
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
