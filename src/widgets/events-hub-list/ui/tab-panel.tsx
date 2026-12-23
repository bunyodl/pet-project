import type { ReactNode } from 'react';
import Animated from 'react-native-reanimated';

import { motion } from '@/shared/config/motion';

interface TabPanelProps {
    active: boolean;
    children: ReactNode;
}

export function TabPanel({ active, children }: TabPanelProps) {
    return (
        <Animated.View
            aria-hidden={!active}
            pointerEvents={active ? 'auto' : 'none'}
            className="absolute inset-0"
            style={{
                opacity: active ? 1 : 0,
                transitionProperty: 'opacity',
                transitionDuration: motion.fast,
            }}
        >
            {children}
        </Animated.View>
    );
}
