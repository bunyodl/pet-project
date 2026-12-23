import { useState } from 'react';
import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MINUTE_MS, OFFLINE_BANNER_MESSAGE } from '@/shared/config/kit/offline-banner';
import { motion } from '@/shared/config/motion';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useNow } from '@/shared/hooks/use-now';
import { cn } from '@/shared/lib/class-names/cn';
import { Banner } from '@/shared/ui/banner';
import { updatedAgo } from '@/shared/ui/offline-updated-ago';
import { Text } from '@/shared/ui/text';

interface OfflineUpdatedCaptionProps {
    updatedAt: number;
    className?: string;
}

export function OfflineUpdatedCaption({ updatedAt, className }: OfflineUpdatedCaptionProps) {
    const online = useIsOnline();
    const now = useNow(MINUTE_MS);

    if (online || updatedAt === 0) {
        return null;
    }

    return (
        <Text className={cn('text-micro text-text-muted text-center', className)}>
            {`Updated ${updatedAgo(Math.max(0, now - updatedAt))}`}
        </Text>
    );
}

export function OfflineBanner() {
    const online = useIsOnline();
    const { top } = useSafeAreaInsets();
    const reducedMotion = useReducedMotion();
    const [stripHeight, setStripHeight] = useState(0);
    const transition = {
        transitionDuration: reducedMotion ? 0 : motion.fast,
        transitionTimingFunction: 'ease',
    } as const;

    return (
        <Animated.View
            aria-hidden={online}
            pointerEvents="none"
            className="z-10 overflow-visible"
            style={{
                height: online ? 0 : stripHeight,
                transitionProperty: 'height',
                ...transition,
            }}
        >
            <Animated.View
                className="bg-ink absolute inset-x-0 top-0"
                style={{
                    paddingTop: top,
                    opacity: online ? 0 : 1,
                    transform: [{ translateY: online ? -(top + stripHeight) : 0 }],
                    transitionProperty: ['opacity', 'transform'],
                    ...transition,
                }}
            >
                <View onLayout={event => setStripHeight(event.nativeEvent.layout.height)}>
                    <Banner variant="offline" message={OFFLINE_BANNER_MESSAGE} />
                </View>
            </Animated.View>
        </Animated.View>
    );
}
