import { View } from 'react-native';

import { FIGHTER_COLUMNS } from '@/views/onboarding/config/personalize/personalize-style';
import { chunk } from '@/views/onboarding/model/personalize/chunk';
import { FighterTile } from '@/views/onboarding/ui/personalize/fighter-tile';
import { SectionTitle } from '@/views/onboarding/ui/personalize/section-title';

import type { PersonalizeOption } from '@/shared/api/mock/personalize/personalize';

type FightersSectionProps = {
    fighters: PersonalizeOption[];
    selected: string[];
    onToggle: (id: string) => void;
};

export function FightersSection({
    fighters,
    selected,
    onToggle,
}: FightersSectionProps) {
    return (
        <View className="gap-3">
            <SectionTitle title="Fighters" />
            <View className="gap-y-3">
                {chunk(fighters, FIGHTER_COLUMNS).map(row => (
                    <View key={row[0]?.id} className="flex-row gap-x-2">
                        {row.map(fighter => (
                            <FighterTile
                                key={fighter.id}
                                fighter={fighter}
                                on={selected.includes(fighter.id)}
                                onToggle={() => onToggle(fighter.id)}
                            />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
}
