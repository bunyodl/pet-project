import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

interface LiveProgressProps {
    done: number;
    total: number;
}

export function LiveProgress({ done, total }: LiveProgressProps) {
    const segments = Array.from({ length: total }, (_, index) => index);

    return (
        <View
            accessible
            aria-label={`${done} of ${total} bouts done`}
            className="flex-row gap-[3px]"
        >
            {segments.map(index => (
                <View
                    key={index}
                    className={cn(
                        'rounded-pill h-[5px] flex-1',
                        index < done && 'bg-on-dark',
                        index === done && 'bg-live',
                        index > done && 'bg-on-dark/20',
                    )}
                />
            ))}
        </View>
    );
}
