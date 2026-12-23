import Swords from 'lucide-react-native/icons/swords';
import { View } from 'react-native';

import type { FighterDetailsResponse } from '@/entities/fighter';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { EmptyState } from '@/shared/ui/empty-state';
import { FilterChips } from '@/shared/ui/filter-chips';

import { groupByYear } from '../lib/group-by-year';
import { useFighterHistory } from '../model/hooks/use-fighter-history';
import { LevelSwitch } from './level-switch';
import { NextFightRow } from './next-fight-row';
import { ShowAllFooter } from './show-all-footer';
import { YearGroup } from './year-group';

interface FighterHistoryProps {
    details: FighterDetailsResponse;
    record: FightingRecordDetailsResponse | undefined;
}

export function FighterHistory({ details, record }: FighterHistoryProps) {
    const history = useFighterHistory(details, record);
    const { next, rows, shownRows } = history;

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
            {history.hasBothLevels ? (
                <LevelSwitch value={history.level} onChange={history.chooseLevel} />
            ) : null}
            {history.options.length > 0 ? (
                <FilterChips
                    options={history.options}
                    value={history.filter}
                    onValueChange={history.chooseFilter}
                />
            ) : null}
            <View className="px-4">
                {next ? <NextFightRow next={next} fighterId={details.fighterProfile.id} /> : null}
                {groupByYear(shownRows).map(group => (
                    <YearGroup key={group.key} group={group} />
                ))}
                {shownRows.length < rows.length ? (
                    <ShowAllFooter
                        shown={shownRows.length}
                        total={rows.length}
                        noun={history.noun}
                        onShowAll={history.showAll}
                    />
                ) : null}
            </View>
        </View>
    );
}
