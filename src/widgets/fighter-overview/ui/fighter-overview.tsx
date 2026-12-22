import { View } from 'react-native';

import type { FighterDetailsResponse } from '@/entities/fighter';

import { useNow } from '@/shared/hooks/use-now';
import { useUnits } from '@/shared/hooks/use-units';
import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { getFactRows } from '../lib/get-fact-rows';
import { getNextFight } from '../lib/get-next-fight';
import { FactList } from './fact-list';
import { FightsForRow } from './fights-for-row';
import { NextFightCard } from './next-fight-card';

const COUNTDOWN_STEP_MS = 60_000;

type FighterOverviewProps = {
    details: FighterDetailsResponse;
    record: FightingRecordDetailsResponse | undefined;
};

export function FighterOverview({ details, record }: FighterOverviewProps) {
    const { fighterProfile, fightingRecords } = details;
    const now = useNow(COUNTDOWN_STEP_MS);
    const nextFight = getNextFight(fightingRecords, now);
    const units = useUnits();
    const facts = getFactRows(fighterProfile, record, units);

    return (
        <View className="gap-7 px-4 pt-6 pb-10">
            {nextFight ? (
                <NextFightCard
                    fight={nextFight}
                    fighterId={fighterProfile.id}
                    now={now}
                />
            ) : null}
            {facts.length > 0 ? <FactList rows={facts} /> : null}
            {record ? <FightsForRow record={record} /> : null}
        </View>
    );
}
