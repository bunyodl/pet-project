import { View } from 'react-native';

import { SectionTitle } from '@/views/onboarding/ui/personalize/section-title';

import type { PersonalizeSport } from '@/shared/api/mock/personalize/personalize';
import { Pill } from '@/shared/ui/pill';

type SportsSectionProps = {
    sports: PersonalizeSport[];
    selected: string[];
    onToggle: (id: string) => void;
};

export function SportsSection({
    sports,
    selected,
    onToggle,
}: SportsSectionProps) {
    return (
        <View className="gap-3">
            <SectionTitle title="Sports" />
            <View className="flex-row flex-wrap gap-2">
                {sports.map(sport => {
                    const on = selected.includes(sport.id);
                    return (
                        <Pill
                            key={sport.id}
                            role="checkbox"
                            size="lg"
                            variant={on ? 'outline' : 'off'}
                            pressed={on}
                            onPress={() => onToggle(sport.id)}
                            className={
                                on
                                    ? 'bg-primary-soft px-4.5'
                                    : 'bg-background px-4.5'
                            }
                            textClassName={
                                on
                                    ? 'text-body font-semibold'
                                    : 'text-body font-medium'
                            }
                        >
                            {sport.name}
                        </Pill>
                    );
                })}
            </View>
        </View>
    );
}
