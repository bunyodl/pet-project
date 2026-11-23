import { View } from 'react-native';

import { Switch } from '@/shared/ui/switch';
import { Text } from '@/shared/ui/text';

type NotificationSwitchRowProps = {
    label: string;
    description: string;
    checked: boolean;
    disabled: boolean;
    onChange: (checked: boolean) => void;
};

export function NotificationSwitchRow({
    label,
    description,
    checked,
    disabled,
    onChange,
}: NotificationSwitchRowProps) {
    return (
        <View className="min-h-16 flex-row items-center gap-3 px-4 py-2.5">
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg text-ink">{label}</Text>
                <Text className="text-caption text-text-muted">
                    {description}
                </Text>
            </View>
            <Switch
                aria-label={label}
                checked={checked}
                disabled={disabled}
                onCheckedChange={onChange}
            />
        </View>
    );
}
