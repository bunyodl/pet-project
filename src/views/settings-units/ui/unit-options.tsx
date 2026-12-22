import { View } from 'react-native';

import {
    UNIT_OPTIONS,
    WEIGHT_CLASS_FOOTNOTE,
} from '@/views/settings-units/config/unit-options';
import { useUnitPreference } from '@/views/settings-units/model/hooks/use-unit-preference';

import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';
import { Text } from '@/shared/ui/text';

export function UnitOptions() {
    const { preference, choose } = useUnitPreference();

    return (
        <View className="gap-2.5">
            <OptionCardGroup aria-label="Units">
                {UNIT_OPTIONS.map(option => (
                    <OptionCard
                        key={option.value}
                        title={option.title}
                        subtitle={option.subtitle()}
                        selected={preference === option.value}
                        onSelect={() => void choose(option.value)}
                    />
                ))}
            </OptionCardGroup>
            <Text className="text-caption text-text-muted">
                {WEIGHT_CLASS_FOOTNOTE}
            </Text>
        </View>
    );
}
