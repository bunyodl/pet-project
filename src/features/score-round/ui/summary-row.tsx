import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

type SummaryRowProps = {
    label: string;
    value: string;
    caption: string;
};

export function SummaryRow({ label, value, caption }: SummaryRowProps) {
    return (
        <View className="bg-surface min-h-14 flex-row items-center gap-3 rounded-lg px-4">
            <Text className="text-caption text-text-muted flex-1 font-semibold">
                {label}
            </Text>
            <Text className="font-display text-number-md text-ink">
                {value}
            </Text>
            <Text className="text-body-sm text-ink flex-1 text-right font-semibold">
                {caption}
            </Text>
        </View>
    );
}
