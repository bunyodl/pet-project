import { Swords } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import type { FighterDetailsResponse } from '@/entities/fighter';

import { useNow } from '@/shared/hooks/use-now';
import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { EmptyState } from '@/shared/ui/empty-state';
import { FilterChips } from '@/shared/ui/filter-chips';

import { HISTORY_LEVELS, INITIAL_ROW_COUNT } from '../config/history-filters';
import { NEXT_FIGHT_STEP_MS } from '../config/history-style';
import { buildHistory } from '../lib/build-history';
import { filterRows, getFilterOptions } from '../lib/get-filter-options';
import { getNextFight } from '../lib/get-next-fight';
import { groupByYear } from '../lib/group-by-year';
import type { HistoryFilter, HistoryLevel } from '../types/history.type';
import { LevelSwitch } from './level-switch';
import { NextFightRow } from './next-fight-row';
import { ShowAllFooter } from './show-all-footer';
import { YearGroup } from './year-group';

type FighterHistoryProps = {
    details: FighterDetailsResponse;
    record: FightingRecordDetailsResponse | undefined;
};

export function FighterHistory({ details, record }: FighterHistoryProps) {
    const { fighterProfile, fightingRecords } = details;
    const now = useNow(NEXT_FIGHT_STEP_MS);
    const [chosenLevel, setChosenLevel] = useState<HistoryLevel>('pro');
    const [chosenFilter, setChosenFilter] = useState<HistoryFilter>('all');
    const [expanded, setExpanded] = useState(false);

    const history = buildHistory(fightingRecords, record);
    const next = getNextFight(fightingRecords, now);
    const fallbackLevel = history.pro.length > 0 ? 'pro' : 'amateur';
    const level = history[chosenLevel].length > 0 ? chosenLevel : fallbackLevel;
    const options = getFilterOptions(history[level]);
    const filter = options.some(option => option.value === chosenFilter)
        ? chosenFilter
        : 'all';
    const rows = filterRows(history[level], filter);
    const shownRows = expanded ? rows : rows.slice(0, INITIAL_ROW_COUNT);
    const noun = HISTORY_LEVELS.find(item => item.value === level)?.noun ?? '';

    if (rows.length === 0 && !next) {
        return (
            <EmptyState
                icon={Swords}
                title="No Fights Yet"
                message="Bouts on this fighter's record appear here."
                className="px-8 pt-14 pb-10"
            />
        );
    }

    return (
        <View className="pt-4 pb-10">
            {history.pro.length > 0 && history.amateur.length > 0 ? (
                <LevelSwitch
                    value={level}
                    onChange={value => {
                        setChosenLevel(value);
                        setChosenFilter('all');
                        setExpanded(false);
                    }}
                />
            ) : null}
            {options.length > 0 ? (
                <FilterChips
                    options={options}
                    value={filter}
                    onValueChange={value => {
                        setChosenFilter(value);
                        setExpanded(false);
                    }}
                />
            ) : null}
            <View className="px-4">
                {next ? (
                    <NextFightRow next={next} fighterId={fighterProfile.id} />
                ) : null}
                {groupByYear(shownRows).map(group => (
                    <YearGroup key={group.key} group={group} />
                ))}
                {shownRows.length < rows.length ? (
                    <ShowAllFooter
                        shown={shownRows.length}
                        total={rows.length}
                        noun={noun}
                        onShowAll={() => setExpanded(true)}
                    />
                ) : null}
            </View>
        </View>
    );
}
