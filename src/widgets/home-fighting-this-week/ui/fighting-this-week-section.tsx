import { ScrollView, View } from 'react-native';

import { useFightingThisWeek } from '../model/hooks/use-fighting-this-week';
import { FightingThisWeekError } from './fighting-this-week-error';
import { FightingThisWeekHeader } from './fighting-this-week-header';
import { FightingThisWeekLoading } from './fighting-this-week-loading';
import { WeekFighterCard } from './week-fighter-card';

export function FightingThisWeekSection() {
    const state = useFightingThisWeek();

    if (state.status === 'empty') {
        return null;
    }

    return (
        <View
            role="region"
            aria-label="Fighting This Week"
            className="gap-3.5 pt-9"
        >
            <FightingThisWeekHeader />
            {state.status === 'loading' ? <FightingThisWeekLoading /> : null}
            {state.status === 'error' ? (
                <FightingThisWeekError onRetry={state.retry} />
            ) : null}
            {state.status === 'ready' ? (
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerClassName="gap-3 px-4"
                >
                    {state.fighters.map(fighter => (
                        <WeekFighterCard key={fighter.key} fighter={fighter} />
                    ))}
                </ScrollView>
            ) : null}
        </View>
    );
}
