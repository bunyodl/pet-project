import type { Href } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { SkipPill } from '@/views/onboarding/shared/ui/skip-pill';

import { Logo } from '@/shared/ui/logo';

const TONES = {
    navy: { ground: 'bg-navy', logo: 'white-g', skip: 'dark' },
    ink: { ground: 'bg-ink', logo: 'white-g', skip: 'dark' },
    light: { ground: 'bg-surface-7', logo: 'g', skip: 'light' },
} as const;

const HEIGHTS = { 430: 'h-[430px]', 470: 'h-[470px]' } as const;

type HeroFrameProps = {
    tone: keyof typeof TONES;
    height: keyof typeof HEIGHTS;
    skipHref?: Href;
    children: ReactNode;
};

export function HeroFrame({
    tone,
    height,
    skipHref,
    children,
}: HeroFrameProps) {
    const { ground, logo, skip } = TONES[tone];

    return (
        <View
            className={`${ground} ${HEIGHTS[height]} overflow-hidden rounded-br-[40px]`}
        >
            {children}
            <View className="absolute top-[62px] left-5">
                <Logo variant={logo} height={30} />
            </View>
            {skipHref && <SkipPill href={skipHref} tone={skip} />}
        </View>
    );
}
