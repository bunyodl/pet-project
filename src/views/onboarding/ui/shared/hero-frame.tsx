import type { Href } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { HEIGHTS, TONES } from '@/views/onboarding/config/shared/hero-frame';
import { SkipPill } from '@/views/onboarding/ui/shared/skip-pill';

import { Logo } from '@/shared/ui/logo';

interface HeroFrameProps {
    tone: keyof typeof TONES;
    height: keyof typeof HEIGHTS;
    skipHref?: Href;
    children: ReactNode;
}

export function HeroFrame({ tone, height, skipHref, children }: HeroFrameProps) {
    const { ground, logo, skip } = TONES[tone];

    return (
        <View className={`${ground} ${HEIGHTS[height]} overflow-hidden rounded-br-[40px]`}>
            {children}
            <View className="absolute top-[62px] left-5">
                <Logo variant={logo} height={30} />
            </View>
            {skipHref && <SkipPill href={skipHref} tone={skip} />}
        </View>
    );
}
