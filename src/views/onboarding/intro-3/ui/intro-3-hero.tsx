import { View } from 'react-native';

import { FLASH_DOTS } from '@/views/onboarding/intro-3/config/intro-3-motion';
import { Crowd } from '@/views/onboarding/intro-3/ui/crowd';
import { FlashDots } from '@/views/onboarding/intro-3/ui/flash-dots';
import { PicksNotification } from '@/views/onboarding/intro-3/ui/picks-notification';
import { ResultNotification } from '@/views/onboarding/intro-3/ui/result-notification';
import { StageBeams } from '@/views/onboarding/intro-3/ui/stage-beams';

import { Logo } from '@/shared/ui/logo';

export function Intro3Hero() {
    return (
        <View className="bg-ink h-[430px] overflow-hidden rounded-br-[40px]">
            <StageBeams />
            <FlashDots dots={FLASH_DOTS} />
            <Crowd />
            <PicksNotification />
            <ResultNotification />
            <View className="absolute top-[62px] left-5">
                <Logo variant="white-g" height={30} />
            </View>
        </View>
    );
}
