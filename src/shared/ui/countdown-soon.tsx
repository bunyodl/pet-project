import { View } from 'react-native';

import { PulseDot } from '@/shared/ui/pulse-dot';
import { Text } from '@/shared/ui/text';

interface CountdownSoonProps {
    minutes: number;
    subline?: string;
}

function CountdownSoon({ minutes, subline }: CountdownSoonProps) {
    return (
        <View className="bg-primary/22 flex-row items-center gap-3 rounded-lg px-4 py-3.5">
            <View
                pointerEvents="none"
                className="border-primary/60 absolute inset-0 rounded-lg border"
            />
            <PulseDot className="bg-primary shadow-focus size-2.5" />
            <View className="flex-1 gap-0.5">
                <Text className="font-display text-on-dark text-number-cell">
                    {`Starts in ${Math.max(1, minutes)} min`}
                </Text>
                {subline ? (
                    <Text className="text-caption text-on-dark-muted">{subline}</Text>
                ) : null}
            </View>
        </View>
    );
}

export { CountdownSoon };
