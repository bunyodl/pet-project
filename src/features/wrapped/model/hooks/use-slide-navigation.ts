import { useIsFocused, useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';

import { WRAPPED_INVITE_FROM_STORY } from '../../config/wrapped-invite';
import { hardwareBackStep, nextStep, previousStep } from '../../lib/slide-steps';
import type { SlideStep } from '../../types/wrapped-slide.type';

export function useSlideNavigation(slides: number[], current: number) {
    const router = useRouter();
    const focused = useIsFocused();

    const go = (step: SlideStep) => {
        switch (step.to) {
            case 'slide':
                router.replace(routes.wrapped.slide(step.slide));
                return;
            case 'invite':
                router.replace({
                    pathname: routes.wrapped.invite,
                    params: { from: WRAPPED_INVITE_FROM_STORY },
                });
                return;
            case 'share':
                router.push(routes.wrapped.share);
                return;
            case 'close':
                router.navigate(routes.home);
        }
    };

    useHardwareBack(focused, () => go(hardwareBackStep(slides, current)));

    return {
        next: () => go(nextStep(slides, current)),
        autoNext: () => {
            const step = nextStep(slides, current);
            if (step.to === 'slide') {
                go(step);
            }
        },
        back: () => go(previousStep(slides, current)),
        close: () => go({ to: 'close' }),
        restart: () => go({ to: 'slide', slide: slides[0] ?? current }),
    };
}
