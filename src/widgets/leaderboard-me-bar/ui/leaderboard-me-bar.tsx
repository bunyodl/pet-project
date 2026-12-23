import { Pressable, View } from 'react-native';

import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { BAR } from '../config/me-bar-style';
import type { MeBarContent } from '../types/me-bar-content.type';
import { BarContent } from './bar-content';

interface LeaderboardMeBarProps {
    content: MeBarContent;
    onPress?: () => void;
    ref?: FocusTarget;
}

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
