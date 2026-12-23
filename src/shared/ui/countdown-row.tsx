import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { type CountdownTime, pad } from '@/shared/ui/countdown-time';
import { Text } from '@/shared/ui/text';

interface CountdownRowProps {
    time: CountdownTime;
    className?: string;
}

function CountdownRow({ time, className }: CountdownRowProps) {
    if (time.started) {
        return null;
    }
    const parts = `${pad(time.hours)}h ${pad(time.minutes)}m`;
    return (
        <View
            role="timer"
            className={cn(
                'bg-surface flex-row items-center justify-between rounded-xl px-4 py-3.5',
                className,
            )}
        >
            <Text className="text-body-sm font-medium">Starts in</Text>
            <Text className="font-display text-ink text-[20px] tracking-[0.3px]">
                {time.days > 0 ? `${time.days}d ${parts}` : parts}
            </Text>
        </View>
    );
}

export { CountdownRow };
