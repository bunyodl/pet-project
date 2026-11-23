import {
    FLASH_DOTS,
    FLASH_GLOW,
    FLASH_MOTION,
    SWEEP_BEAMS,
} from '@/views/onboarding/intro-3/config/intro-3-motion';
import { Crowd } from '@/views/onboarding/intro-3/ui/crowd';
import { PicksNotification } from '@/views/onboarding/intro-3/ui/picks-notification';
import { ResultNotification } from '@/views/onboarding/intro-3/ui/result-notification';
import { FlashDots } from '@/views/onboarding/shared/ui/flash-dots';
import { HeroFrame } from '@/views/onboarding/shared/ui/hero-frame';
import { SweepBeams } from '@/views/onboarding/shared/ui/sweep-beams';

export function Intro3Hero() {
    return (
        <HeroFrame tone="ink" height={430}>
            <SweepBeams config={SWEEP_BEAMS} />
            <FlashDots
                dots={FLASH_DOTS}
                glow={FLASH_GLOW}
                motion={FLASH_MOTION}
            />
            <Crowd />
            <PicksNotification />
            <ResultNotification />
        </HeroFrame>
    );
}
