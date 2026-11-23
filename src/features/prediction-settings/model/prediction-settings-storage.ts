import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';
import { defaultPredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings-data';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

function storageKey(scope: string): string {
    return `greyball.prediction-settings.${scope}`;
}

export async function readPredictionSettings(
    scope: string,
): Promise<PredictionSettings> {
    const raw = await queryCacheStorage.getItem(storageKey(scope));
    if (raw === null) return defaultPredictionSettings;
    return { ...defaultPredictionSettings, ...JSON.parse(raw) };
}

export function writePredictionSettings(
    scope: string,
    settings: PredictionSettings,
): Promise<void> {
    return queryCacheStorage.setItem(
        storageKey(scope),
        JSON.stringify(settings),
    );
}
