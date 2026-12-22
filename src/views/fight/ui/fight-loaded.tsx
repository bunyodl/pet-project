import { RefreshControl, ScrollView } from 'react-native';

import { FightHeader } from '@/widgets/fight-header';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { buildHeaderProps } from '../lib/build-header-props';
import { useFightHeaderActions } from '../model/hooks/use-fight-header-actions';
import { useFightScreenData } from '../model/hooks/use-fight-screen-data';
import type { FightRecord } from '../types/fight-record.type';
import { FightSections } from './fight-sections';

type FightLoadedProps = {
    fight: FightRecord;
    refetchFight: () => Promise<unknown>;
};

export function FightLoaded({ fight, refetchFight }: FightLoadedProps) {
    const { data, refetchStats } = useFightScreenData(fight);
    const { onBack, onShare } = useFightHeaderActions(data.event);
    const { refreshing, onRefresh } = usePullToRefresh(
        refetchFight,
        refetchStats,
    );

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                contentContainerClassName="pb-10"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <FightHeader
                    {...buildHeaderProps({
                        fight,
                        event: data.event,
                        phase: data.phase,
                    })}
                    onBack={onBack}
                    onShare={onShare}
                />
                <FightSections data={data} />
            </ScrollView>
        </ScreenEnter>
    );
}
