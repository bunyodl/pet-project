import { Pressable, View } from 'react-native';

import type { FocusTarget } from '@/shared/ui/overlay-layer';

import type { MeBarContent } from '../types/me-bar-content.type';
import { BarContent } from './bar-content';

interface LeaderboardMeBarProps {
    content: MeBarContent;
    onPress?: () => void;
    ref?: FocusTarget;
}

const BAR =
    'bg-ink greyball-border shadow-toast mx-3 mb-2.5 flex-row items-center gap-3 px-3.5 py-3';

export function LeaderboardMeBar({ content, onPress, ref }: LeaderboardMeBarProps) {
    if (!onPress) {
        return (
            <View className={BAR}>
                <BarContent content={content} />
            </View>
        );
    }

    return (
        <Pressable
            ref={ref}
            role="button"
            aria-label={content.title}
            onPress={onPress}
            className={`${BAR} active:opacity-90`}
        >
            <BarContent content={content} />
        </Pressable>
    );
}
