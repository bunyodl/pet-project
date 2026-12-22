import type { ReactNode } from 'react';
import Animated from 'react-native-reanimated';

import { useEntranceStyle } from '../model/hooks/use-entrance-style';
import type { EntranceKind } from '../types/wrapped-slide.type';

const ORIGIN: Partial<Record<EntranceKind, { transformOrigin: string }>> = {
    grow: { transformOrigin: 'left' },
    growy: { transformOrigin: 'bottom' },
};

type WrappedEntranceProps = {
    kind: EntranceKind;
    delay: number;
    className?: string;
    children?: ReactNode;
};

export function WrappedEntrance({
    kind,
    delay,
    className,
    children,
}: WrappedEntranceProps) {
    const style = useEntranceStyle(kind, delay);

    return (
        <Animated.View className={className} style={[ORIGIN[kind], style]}>
            {children}
        </Animated.View>
    );
}
