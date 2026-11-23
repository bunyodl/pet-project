import { DotGrid } from '@/views/onboarding/intro-2/ui/dot-grid';
import { EventCard } from '@/views/onboarding/intro-2/ui/event-card';
import { FighterCard } from '@/views/onboarding/intro-2/ui/fighter-card';
import { ResultCard } from '@/views/onboarding/intro-2/ui/result-card';
import { HeroFrame } from '@/views/onboarding/shared/ui/hero-frame';

export function Intro2Hero() {
    return (
        <HeroFrame tone="light" height={470} skipHref="/intro-3">
            <DotGrid />
            <EventCard />
            <FighterCard />
            <ResultCard />
        </HeroFrame>
    );
}
