import {
    FLASH_DOTS,
    FLASH_GLOW,
    FLASH_MOTION,
    SWEEP_BEAMS,
} from '@/views/onboarding/config/intro-3/intro-3-motion';
import { Crowd } from '@/views/onboarding/ui/intro-3/crowd';
import { PicksNotification } from '@/views/onboarding/ui/intro-3/picks-notification';
import { ResultNotification } from '@/views/onboarding/ui/intro-3/result-notification';
import { FlashDots } from '@/views/onboarding/ui/shared/flash-dots';
import { HeroFrame } from '@/views/onboarding/ui/shared/hero-frame';
import { SweepBeams } from '@/views/onboarding/ui/shared/sweep-beams';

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
