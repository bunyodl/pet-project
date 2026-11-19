import { useState } from 'react';

import { FighterDetailsCard } from '@/widgets/fighter-details-card';

import {
    FighterDetailsFights,
    type FighterDetailsResponse,
    type FightingRecordDetailsResponse,
    getFightingRecordKey,
} from '@/entities/fighter';

interface FighterDetailsViewProps {
    fighterDetails: FighterDetailsResponse;
}

function getTotalFights(record: FightingRecordDetailsResponse): number {
    const { stats } = record;
    if (!stats) return 0;
    return stats.wins + stats.losses + stats.draws + stats.noContests;
}

/** Key of the record with the most fights; a tie keeps the earlier record. */
function getDefaultDisciplineKey(
    records: FightingRecordDetailsResponse[],
): string {
    const [first, ...rest] = records;
    if (!first) return '';

    let best = first;
    for (const record of rest) {
        if (getTotalFights(record) > getTotalFights(best)) best = record;
    }

    return getFightingRecordKey(best);
}

export function FighterDetailsView({
    fighterDetails,
}: FighterDetailsViewProps) {
    const [selectedDiscipline, setSelectedDiscipline] = useState(() =>
        getDefaultDisciplineKey(fighterDetails.fightingRecords),
    );

    const currentFightingRecord = fighterDetails.fightingRecords.find(
        record => getFightingRecordKey(record) === selectedDiscipline,
    );

    return (
        <>
            <FighterDetailsCard
                fighterDetails={fighterDetails}
                selectedDiscipline={selectedDiscipline}
                onDisciplineChange={setSelectedDiscipline}
            />

            {currentFightingRecord && (
                <FighterDetailsFights fightingRecord={currentFightingRecord} />
            )}
        </>
    );
}
