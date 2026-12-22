import type { WrappedYear } from '@/shared/api/mock/wrapped/wrapped';
import { wrappedData } from '@/shared/api/mock/wrapped/wrapped-data';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getWrapped(): WrappedYear {
    if (getFeatureSource('wrapped') === 'mock') {
        return wrappedData;
    }
    throw new Error('Wrapped has no API yet.');
}
