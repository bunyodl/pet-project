import { useRouter } from 'expo-router';

import { WRAPPED_SLIDES } from '@/features/wrapped';

import { routes } from '@/shared/config/routes';

export function useBackToYear() {
    const router = useRouter();
    const lastSlide = WRAPPED_SLIDES.length;

    return () =>
        router.canGoBack()
            ? router.back()
            : router.replace(routes.wrapped.slide(lastSlide));
}
