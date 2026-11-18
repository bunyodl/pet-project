import { View } from 'react-native';

import { TypographyH2 } from '@/shared/ui/typography';

import type {
    FightingRecordDetailsResponse,
    FightingRecordFightResponse,
} from '../../types/fighting-record-details-response.type';
import { FighterDetailsPreviousFights } from './fighter-details-previous-fights';
import { FighterDetailsScheduledFight } from './fighter-details-scheduled-fight';

interface FighterDetailsFightsProps {
    fightingRecord: FightingRecordDetailsResponse;
}

function getFightingRecordTitle(record: FightingRecordDetailsResponse): string {
    return `${record.isPro ? 'Pro' : 'Amateur'} ${record.discipline} Record`;
}

/** Scheduled fights, then the pro and amateur records of one discipline. */
export function FighterDetailsFights({
    fightingRecord,
}: FighterDetailsFightsProps) {
    const { fights, fighterId } = fightingRecord;

    // Cancelled fights are pro fights; their row shows a `C` result.
    const allProFights: FightingRecordFightResponse[] = [
        ...(fights?.proFights ?? []),
        ...(fights?.cancelledFights ?? []).map(fight => ({
            ...fight,
            weight: null,
        })),
    ];
    const scheduledFights = fights?.scheduledFights ?? [];
    const amateurFights = fights?.amateurFights ?? [];

    if (
        !scheduledFights.length &&
        !allProFights.length &&
        !amateurFights.length
    ) {
        return null;
    }

    return (
        <View aria-label="Fighter fight history" className="flex-col gap-6">
            {scheduledFights.length > 0 && (
                <View className="flex-col gap-4">
                    <TypographyH2 className="text-secondary pb-0 text-xl font-bold">
                        {scheduledFights.length === 1
                            ? 'Scheduled Fight'
                            : 'Scheduled Fights'}
                    </TypographyH2>

                    <View className="flex-col gap-4">
                        {scheduledFights.map(scheduledFight => (
                            <FighterDetailsScheduledFight
                                key={scheduledFight.id}
                                scheduledFight={scheduledFight}
                                currentFighterId={fighterId}
                            />
                        ))}
                    </View>
                </View>
            )}

            <FighterDetailsPreviousFights
                title={getFightingRecordTitle(fightingRecord)}
                fights={allProFights}
                currentFighterId={fighterId}
            />

            <FighterDetailsPreviousFights
                title="Amateur Record"
                fights={amateurFights}
                currentFighterId={fighterId}
            />
        </View>
    );
}
