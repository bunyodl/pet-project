import { useLocales } from 'expo-localization';
import { View } from 'react-native';

import { UNIT_OPTIONS, WEIGHT_CLASS_FOOTNOTE } from '@/views/settings-units/config/unit-options';

import { useUnitPreference } from '@/shared/hooks/use-unit-preference';
import { setUnitPreference } from '@/shared/lib/units/unit-preference-store';
import { resolveUnitSystem } from '@/shared/lib/units/unit-system';
import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';
import { Text } from '@/shared/ui/text';

export function UnitOptions() {
    const preference = useUnitPreference();
    const [locale] = useLocales();
    const automatic = resolveUnitSystem('automatic', locale);

    return (
        <View className="gap-2.5">
            <OptionCardGroup aria-label="Units">
                {UNIT_OPTIONS.map(option => (
                    <OptionCard
                        key={option.value}
                        title={option.title}
                        subtitle={option.subtitle(automatic)}
                        selected={preference === option.value}
                        onSelect={() => void setUnitPreference(option.value)}
                    />
                ))}
            </OptionCardGroup>
            <Text className="text-caption text-text-muted">{WEIGHT_CLASS_FOOTNOTE}</Text>
        </View>
    );
}
