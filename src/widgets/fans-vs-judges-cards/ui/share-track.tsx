import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

type ShareTrackProps = {
    from: 'centre-left' | 'centre-right';
    percent: number;
    fillClassName: string;
};

export function ShareTrack({ from, percent, fillClassName }: ShareTrackProps) {
    return (
        <View
            className={cn(
                'bg-surface h-3 w-25 flex-row overflow-hidden',
                from === 'centre-left'
                    ? 'justify-end rounded-l-sm'
                    : 'rounded-r-sm',
            )}
        >
            <View
                className={cn('h-full', fillClassName)}
                style={{ width: `${percent}%` }}
            />
        </View>
    );
}
