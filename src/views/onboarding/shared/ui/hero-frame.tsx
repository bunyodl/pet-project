import type { Href } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { SkipPill } from '@/views/onboarding/shared/ui/skip-pill';

import { Logo } from '@/shared/ui/logo';

type HeroFrameProps = { skipHref: Href; children: ReactNode };

export function HeroFrame({ skipHref, children }: HeroFrameProps) {
    return (
        <View className="bg-navy h-[470px] overflow-hidden rounded-br-[40px]">
            {children}
            <View className="absolute top-[62px] left-5">
                <Logo variant="white-g" height={30} />
            </View>
            <SkipPill href={skipHref} />
        </View>
    );
}
