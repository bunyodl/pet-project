import { View } from 'react-native';

import { Switch } from '@/shared/ui/switch';
import { Text } from '@/shared/ui/text';

type SettingsSwitchRowProps = {
    label: string;
    description: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
};

export function SettingsSwitchRow({
    label,
    description,
    checked,
    onCheckedChange,
}: SettingsSwitchRowProps) {
    return (
        <View className="min-h-16 flex-row items-center gap-3 px-4 py-2.5">
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg leading-5">{label}</Text>
                <Text className="text-caption text-text-muted leading-4">
                    {description}
                </Text>
            </View>
            <Switch
                aria-label={label}
                checked={checked}
                onCheckedChange={onCheckedChange}
            />
        </View>
    );
}
