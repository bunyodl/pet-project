import { Redirect, usePathname } from 'expo-router';

import { useLevelUpWatch } from '@/features/prediction-recap';
import { usePredictionSettings } from '@/features/prediction-settings';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';

import { recapSlugFromPath } from '../lib/recap-slug-from-path';
import { useLevelUpMomentEffects } from '../model/hooks/use-level-up-moment-effects';

export function LevelUpWatch() {
    const { enabled } = useFeature('myPredictions');
    const pathname = usePathname();
    const { settings } = usePredictionSettings();
    const watch = useLevelUpWatch({ enabled });
    useLevelUpMomentEffects(watch, settings.vibration);

    if (watch.moment === 'none' || pathname === routes.unlock) return null;

    const event = recapSlugFromPath(pathname);

    return (
        <Redirect
            href={{
                pathname: routes.unlock,
                params: event
                    ? { kind: watch.moment, event }
                    : { kind: watch.moment },
            }}
        />
    );
}
