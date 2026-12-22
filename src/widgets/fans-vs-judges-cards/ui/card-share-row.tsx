import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { CardRowModel } from '../types/card-row.type';
import { ShareTrack } from './share-track';

export function CardShareRow({ score, percent, side, isYours }: CardRowModel) {
    const even = side === 'even';
    const leftFill = side === 'left' ? percent : even ? percent / 2 : 0;
    const rightFill = side === 'right' ? percent : even ? percent / 2 : 0;
    const label = `${percent}%`;

    return (
        <View
            accessible
            aria-label={`${score}: ${label} of fans${isYours ? ', your card' : ''}`}
            className={cn(
                'flex-row items-center gap-2 rounded-md px-2 py-2.5',
                isYours ? 'border-primary border-2' : 'border-border border',
            )}
        >
            <View className="flex-1 flex-row items-center justify-end gap-2">
                <Text
                    className={cn(
                        'text-body-sm min-w-8.5 text-right font-bold',
                        even ? 'text-text-muted' : 'text-primary-text',
                    )}
                >
                    {side === 'right' ? '' : label}
                </Text>
                <ShareTrack
                    from="centre-left"
                    percent={leftFill}
                    fillClassName={even ? 'bg-switch-off' : 'bg-primary'}
                />
            </View>
            <View className="w-16 items-center gap-0.5">
                <Text className="font-display text-number-sm">{score}</Text>
                {isYours ? (
                    <Text className="text-tab-label text-primary-text font-bold">
                        Your card
                    </Text>
                ) : null}
            </View>
            <View className="flex-1 flex-row items-center gap-2">
                <ShareTrack
                    from="centre-right"
                    percent={rightFill}
                    fillClassName={even ? 'bg-switch-off' : 'bg-ink'}
                />
                <Text className="text-body-sm text-ink min-w-8.5 font-bold">
                    {side === 'right' ? label : ''}
                </Text>
            </View>
        </View>
    );
}
