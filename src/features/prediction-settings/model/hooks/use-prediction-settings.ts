import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { defaultPredictionSettings } from '../../config/default-prediction-settings';
import type { PredictionSettings } from '../../types/prediction-settings.type';
import { readPredictionSettings, writePredictionSettings } from '../prediction-settings-storage';
import { predictionSettingsKeys } from '../query-keys';

const DEVICE_SCOPE = 'device';

export function usePredictionSettings() {
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const scope = user?.id ?? DEVICE_SCOPE;
    const queryKey = predictionSettingsKeys.scope(scope);

    const { data: settings } = useQuery({
        queryKey,
        queryFn: () => readPredictionSettings(scope),
        placeholderData: defaultPredictionSettings,
        staleTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    function setSetting<K extends keyof PredictionSettings>(key: K, value: PredictionSettings[K]) {
        const next = {
            ...(settings ?? defaultPredictionSettings),
            [key]: value,
        };
        queryClient.setQueryData(queryKey, next);
        void writePredictionSettings(scope, next);
    }

    return { settings: settings ?? defaultPredictionSettings, setSetting };
}
