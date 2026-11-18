import { View } from 'react-native';

import {
    FighterDetailsCardStatsTabs,
    FighterDetailsMobileContent,
    type FighterProfileResponse,
    type FightingRecordDetailsResponse,
    useFighterDetailsCardStats,
} from '@/entities/fighter';

import { Card } from '@/shared/ui/card';
import { SuggestEditDialog } from '@/shared/ui/suggest-edit-dialog';

interface FighterDetailsCardStatsProps {
    fighterProfile: FighterProfileResponse;
    fightingRecords: FightingRecordDetailsResponse[];
    selectedDiscipline: string;
    organizationName?: string | null;
    organizationSlug?: string | null;
    affiliation?: string | null;
}

/**
 * The combined stats card: Wins / Losses tabs with method bars, then the
 * fighter detail rows.
 */
export function FighterDetailsCardStats({
    fighterProfile,
    fightingRecords,
    selectedDiscipline,
    organizationName,
    organizationSlug,
    affiliation,
}: FighterDetailsCardStatsProps) {
    const { stats, totalWins, totalLosses, activeTab, setActiveTab } =
        useFighterDetailsCardStats({ fightingRecords, selectedDiscipline });

    return (
        <Card className="border-line-1 bg-surface-2 relative w-full flex-col gap-4 p-4 shadow-none">
            <View className="absolute -top-3 right-4">
                <SuggestEditDialog
                    entityType="athletes"
                    entityId={fighterProfile.id}
                    entityName={fighterProfile.fullName}
                    triggerAriaLabel="Suggest an edit for this athlete"
                />
            </View>

            <FighterDetailsCardStatsTabs
                activeTab={activeTab}
                onTabChange={setActiveTab}
                stats={stats}
                totalWins={totalWins}
                totalLosses={totalLosses}
            />

            <FighterDetailsMobileContent
                fighterProfile={fighterProfile}
                organizationName={organizationName}
                organizationSlug={organizationSlug}
                affiliation={affiliation}
            />
        </Card>
    );
}
