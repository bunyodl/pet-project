import { useState } from 'react';

import type { FighterDetailsResponse } from '@/entities/fighter';

import { useNow } from '@/shared/hooks/use-now';
import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { HISTORY_LEVELS, INITIAL_ROW_COUNT } from '../../config/history-filters';
import { NEXT_FIGHT_STEP_MS } from '../../config/history-style';
import { buildHistory } from '../../lib/build-history';
import { filterRows, getFilterOptions } from '../../lib/get-filter-options';
import { getNextFight } from '../../lib/get-next-fight';
import type { HistoryFilter, HistoryLevel } from '../../types/history.type';

export function useFighterHistory(
    { fightingRecords }: FighterDetailsResponse,
    record: FightingRecordDetailsResponse | undefined,
) {
    const now = useNow(NEXT_FIGHT_STEP_MS);
    const [chosenLevel, setChosenLevel] = useState<HistoryLevel>('pro');
    const [chosenFilter, setChosenFilter] = useState<HistoryFilter>('all');
    const [expanded, setExpanded] = useState(false);

    const history = buildHistory(fightingRecords, record);
    const fallbackLevel = history.pro.length > 0 ? 'pro' : 'amateur';
    const level = history[chosenLevel].length > 0 ? chosenLevel : fallbackLevel;
    const options = getFilterOptions(history[level]);
    const filter = options.some(option => option.value === chosenFilter) ? chosenFilter : 'all';
    const rows = filterRows(history[level], filter);

    return {
        next: getNextFight(fightingRecords, now),
        hasBothLevels: history.pro.length > 0 && history.amateur.length > 0,
        level,
        options,
        filter,
        rows,
        shownRows: expanded ? rows : rows.slice(0, INITIAL_ROW_COUNT),
        noun: HISTORY_LEVELS.find(item => item.value === level)?.noun ?? '',
        chooseLevel: (value: HistoryLevel) => {
            setChosenLevel(value);
            setChosenFilter('all');
            setExpanded(false);
        },
        chooseFilter: (value: HistoryFilter) => {
            setChosenFilter(value);
            setExpanded(false);
        },
        showAll: () => setExpanded(true),
    };
}
