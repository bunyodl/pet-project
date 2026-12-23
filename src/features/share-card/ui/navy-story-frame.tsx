import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

import { CARD_SIZES } from '../config/share-card';

interface NavyStoryFrameProps {
    caption: string;
    children: ReactNode;
}

export function NavyStoryFrame({ caption, children }: NavyStoryFrameProps) {
    return (
        <View
            className="greyball-hero-border bg-navy overflow-hidden px-5.5 pt-7 pb-7"
            style={CARD_SIZES.recap}
        >
            <View className="flex-row items-center justify-between">
                <Logo variant="white-g" height={26} />
                <Text className="text-tab-label text-on-dark/70 font-semibold tracking-[0.8px] uppercase">
                    {caption}
                </Text>
            </View>
            {children}
        </View>
    );
}
