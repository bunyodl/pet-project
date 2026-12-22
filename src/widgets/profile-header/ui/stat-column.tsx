import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

type StatColumnProps = {
    label: string;
    value: string;
};

export function StatColumn({ label, value }: StatColumnProps) {
    return (
        <View
            accessible
            aria-label={`${value} ${label}`}
            className="min-w-0 flex-1 items-center gap-0.5"
        >
            <Text className="text-ink font-display text-[22px] leading-[1.2]">
                {value}
            </Text>
            <Text className="text-caption text-text-muted">{label}</Text>
        </View>
    );
}
