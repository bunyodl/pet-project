import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { defaultPredictionSettings } from '../config/default-prediction-settings';
import type { PredictionSettings } from '../types/prediction-settings.type';

function storageKey(scope: string): string {
    return `greyball.prediction-settings.${scope}`;
}

export async function readPredictionSettings(scope: string): Promise<PredictionSettings> {
    const raw = await queryCacheStorage.getItem(storageKey(scope));
    if (raw === null) {
        return defaultPredictionSettings;
    }
    return { ...defaultPredictionSettings, ...JSON.parse(raw) };
}

export function writePredictionSettings(
    scope: string,
    settings: PredictionSettings,
): Promise<void> {
    return queryCacheStorage.setItem(storageKey(scope), JSON.stringify(settings));
}
