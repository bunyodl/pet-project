import { X } from 'lucide-react-native';
import { View } from 'react-native';

import { formatXpDelta } from '@/features/xp-penalties';

import { cn } from '@/shared/lib/class-names/cn';
import { IconButton } from '@/shared/ui/icon-button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

import { NET_XP_CLASS, POP } from '../config/recap-motion';
import type { Recap } from '../lib/build-recap';
import { MotionIn } from './motion-in';

type RecapHeroProps = { recap: Recap; onClose: () => void };

export function RecapHero({ recap, onClose }: RecapHeroProps) {
    return (
        <View
            className="bg-navy gap-4.5 rounded-br-[32px] px-5 pb-7"
            style={{ paddingTop: useSafeTopHeight() }}
        >
            <View className="flex-row items-center justify-between">
                <Text className="text-label-caps text-on-dark-muted font-semibold tracking-[1px] uppercase">
                    Fight-Night Recap
                </Text>
                <IconButton
                    icon={X}
                    label="Close"
                    variant="dark"
                    onPress={onClose}
                />
            </View>
            <Text
                role="heading"
                aria-level={1}
                className="text-on-dark text-[24px] leading-[1.2] font-bold"
            >
                {recap.eventName}
            </Text>
            <View className="flex-row items-end justify-between">
                <View>
                    <MotionIn
                        keyframes={POP.keyframes}
                        durationMs={POP.durationMs}
                        delayMs={POP.delaysMs.score}
                    >
                        <Text className="font-display text-on-dark text-[56px] leading-none">
                            {recap.score}
                        </Text>
                    </MotionIn>
                    <Text className="text-body-sm text-on-dark-muted">
                        {recap.scoreCaption}
                    </Text>
                </View>
                <View className="items-end">
                    <MotionIn
                        keyframes={POP.keyframes}
                        durationMs={POP.durationMs}
                        delayMs={POP.delaysMs.net}
                    >
                        <Text className={cn('font-display', NET_XP_CLASS)}>
                            {formatXpDelta(recap.breakdown.net)}
                        </Text>
                    </MotionIn>
                    <Text className="text-body-sm text-on-dark-muted">
                        net tonight
                    </Text>
                </View>
            </View>
        </View>
    );
}
