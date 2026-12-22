import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type SummaryRowProps = {
    label: string;
    value: string;
    caption: string;
    highlighted?: boolean;
};

export function SummaryRow({
    label,
    value,
    caption,
    highlighted = false,
}: SummaryRowProps) {
    return (
        <View
            className={cn(
                'bg-surface flex-1 items-center gap-1 rounded-lg p-4',
                highlighted && 'border-primary bg-background border-2',
            )}
        >
            <Text className="text-micro text-text-muted">{label}</Text>
            <Text className="font-display text-number-lg text-ink">
                {value}
            </Text>
            <Text className="text-caption text-ink font-semibold">
                {caption}
            </Text>
        </View>
    );
}
