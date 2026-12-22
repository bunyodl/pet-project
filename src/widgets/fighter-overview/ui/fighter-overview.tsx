import { View } from 'react-native';

import type {
    FighterDetailsResponse,
    FightingRecordDetailsResponse,
} from '@/entities/fighter';

import { getFactRows } from '../lib/get-fact-rows';
import { getNextFight } from '../lib/get-next-fight';
import { FactList } from './fact-list';
import { FightsForRow } from './fights-for-row';
import { NextFightCard } from './next-fight-card';

type FighterOverviewProps = {
    details: FighterDetailsResponse;
    record: FightingRecordDetailsResponse | undefined;
};

export function FighterOverview({ details, record }: FighterOverviewProps) {
    const { fighterProfile, fightingRecords } = details;
    const nextFight = getNextFight(fightingRecords);
    const facts = getFactRows(fighterProfile, record);

    return (
        <View className="gap-5 px-4 pt-5.5 pb-10">
            {nextFight ? (
                <NextFightCard
                    fight={nextFight}
                    fighterId={fighterProfile.id}
                />
            ) : null}
            {facts.length > 0 ? <FactList rows={facts} /> : null}
            {record ? <FightsForRow record={record} /> : null}
        </View>
    );
}
