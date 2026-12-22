import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Text } from '@/shared/ui/text';

import { PODIUM_SLOTS, riseMotion } from '../config/podium-config';
import type { PodiumEntry } from '../types/podium-entry.type';

type PodiumColumnProps = {
    entry: PodiumEntry;
    place: number;
    order: number;
};

export function PodiumColumn({ entry, place, order }: PodiumColumnProps) {
    const reduced = useReducedMotion();
    const slot = PODIUM_SLOTS[place];
    if (!slot) return null;

    return (
        <View role="listitem" className="min-w-0 flex-1 basis-0">
            <Animated.View
                style={reduced ? undefined : riseMotion(order)}
                className="w-full items-center"
            >
                <View
                    aria-hidden
                    className={cn('rounded-full border-2', slot.ringClassName)}
                >
                    <View className="border-on-dark rounded-full border-[3px]">
                        <Avatar className={slot.avatarClassName}>
                            <AvatarFallback textClassName="text-body-lg">
                                {initialsFormatter(entry.name)}
                            </AvatarFallback>
                        </Avatar>
                    </View>
                </View>
                <Text
                    numberOfLines={1}
                    className="text-caption mt-1.5 w-full text-center font-semibold"
                >
                    {entry.name}
                </Text>
                <Text className="text-micro text-text-muted mb-1.5 text-center">
                    {entry.valueLabel}
                </Text>
                <View
                    className={cn(
                        'w-full items-center rounded-tl-md rounded-tr-xs pt-2.5',
                        slot.blockClassName,
                    )}
                    style={{ height: slot.height }}
                >
                    <Text className="font-display text-number-split text-on-dark">
                        {entry.rank}
                    </Text>
                </View>
            </Animated.View>
        </View>
    );
}
