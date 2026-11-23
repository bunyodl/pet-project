import { View } from 'react-native';

import { DotGrid } from '@/views/onboarding/intro-2/ui/dot-grid';
import { EventCard } from '@/views/onboarding/intro-2/ui/event-card';
import { FighterCard } from '@/views/onboarding/intro-2/ui/fighter-card';
import { ResultCard } from '@/views/onboarding/intro-2/ui/result-card';
import { SkipPill } from '@/views/onboarding/shared/ui/skip-pill';

import { Logo } from '@/shared/ui/logo';

export function Intro2Hero() {
    return (
        <View className="bg-surface-7 h-[470px] overflow-hidden rounded-br-[40px]">
            <DotGrid />
            <EventCard />
            <FighterCard />
            <ResultCard />
            <View className="absolute top-[62px] left-5">
                <Logo variant="g" height={30} />
            </View>
            <SkipPill href="/intro-3" tone="light" />
        </View>
    );
}
