import type { PersonalizeOptions } from '@/shared/api/mock/personalize/personalize';
import { personalizeData } from '@/shared/api/mock/personalize/personalize-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getPersonalize(): Promise<PersonalizeOptions> {
    if (getFeatureSource('personalize') === 'mock') {
        return withLatency(personalizeData);
    }
    return Promise.reject(new Error('Personalize has no API yet.'));
}
