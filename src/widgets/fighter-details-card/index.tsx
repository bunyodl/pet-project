import { View } from 'react-native';

import { FighterDetailsCardStats } from '@/features/view-fighter-details-card-stats';

import {
    FighterDetailsCardMobileHeader,
    type FighterDetailsResponse,
    getFightingRecordKey,
} from '@/entities/fighter';

interface FighterDetailsCardProps {
    fighterDetails: FighterDetailsResponse;
    selectedDiscipline: string;
    onDisciplineChange: (discipline: string) => void;
}

/**
 * Fighter header (photo, name, flag, record picker) above the stats card.
 */
export function FighterDetailsCard({
    fighterDetails,
    selectedDiscipline,
    onDisciplineChange,
}: FighterDetailsCardProps) {
    const { fighterProfile, fightingRecords } = fighterDetails;
    const currentRecord = fightingRecords.find(
        record => getFightingRecordKey(record) === selectedDiscipline,
    );

    return (
        <View className="mt-6 flex-col gap-6">
            <FighterDetailsCardMobileHeader
                fighterProfile={fighterProfile}
                fightingRecords={fightingRecords}
                selectedDiscipline={selectedDiscipline}
                onDisciplineChange={onDisciplineChange}
            />

            <FighterDetailsCardStats
                fighterProfile={fighterProfile}
                fightingRecords={fightingRecords}
                selectedDiscipline={selectedDiscipline}
                organizationName={currentRecord?.organizationName}
                organizationSlug={currentRecord?.organizationSlug}
                affiliation={currentRecord?.affiliation}
            />
        </View>
    );
}
