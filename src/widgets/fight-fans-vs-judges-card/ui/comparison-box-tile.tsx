import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { ComparisonBox } from '../types/comparison-box.type';

export function ComparisonBoxTile({
    label,
    value,
    name,
    highlighted,
}: ComparisonBox) {
    return (
        <View
            accessible
            aria-label={[label, value, name].filter(Boolean).join(', ')}
            className={cn(
                'flex-1 items-center gap-1 rounded-lg px-2.5 py-3.5',
                highlighted ? 'border-primary border-2' : 'bg-surface',
                value === null && 'border-border justify-center border',
            )}
        >
            {value === null ? (
                <Text className="text-micro text-text-muted text-center">
                    {name}
                </Text>
            ) : (
                <>
                    <Text className="text-micro text-text-muted text-center">
                        {label}
                    </Text>
                    <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        className="font-display text-section text-ink"
                    >
                        {value}
                    </Text>
                    {name ? (
                        <Text
                            numberOfLines={1}
                            className="text-micro text-ink font-semibold"
                        >
                            {name}
                        </Text>
                    ) : null}
                </>
            )}
        </View>
    );
}
