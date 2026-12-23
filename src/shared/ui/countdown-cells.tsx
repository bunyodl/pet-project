import { View } from 'react-native';

import { type CountdownTime, pad } from '@/shared/ui/countdown-time';
import { Text } from '@/shared/ui/text';

interface CountdownCellsProps {
    time: CountdownTime;
    title?: string;
}

function CountdownCells({ time, title }: CountdownCellsProps) {
    const cells = [
        ...(time.days > 0 ? [{ label: 'Days', value: time.days }] : []),
        { label: 'Hours', value: time.hours },
        { label: 'Minutes', value: time.minutes },
    ];

    return (
        <>
            {title ? <Text className="text-card-title text-on-dark font-bold">{title}</Text> : null}
            <View className="flex-row gap-2">
                {cells.map(cell => (
                    <View
                        key={cell.label}
                        className="bg-on-dark-fill flex-1 items-center gap-0.5 rounded-md py-2.5"
                    >
                        <Text className="font-display text-on-dark text-number-cell">
                            {pad(cell.value)}
                        </Text>
                        <Text className="text-tab-label text-on-dark-muted font-normal">
                            {cell.label}
                        </Text>
                    </View>
                ))}
            </View>
        </>
    );
}

export { CountdownCells };
