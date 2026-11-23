import { DotGrid } from '@/views/onboarding/ui/intro-2/dot-grid';
import { EventCard } from '@/views/onboarding/ui/intro-2/event-card';
import { FighterCard } from '@/views/onboarding/ui/intro-2/fighter-card';
import { ResultCard } from '@/views/onboarding/ui/intro-2/result-card';
import { HeroFrame } from '@/views/onboarding/ui/shared/hero-frame';

import { routes } from '@/shared/config/routes';

export function Intro2Hero() {
    return (
        <HeroFrame tone="light" height={470} skipHref={routes.intro3}>
            <DotGrid />
            <EventCard />
            <FighterCard />
            <ResultCard />
        </HeroFrame>
    );
}
