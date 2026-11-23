import { useLocalSearchParams, useRouter } from 'expo-router';

import { resolveWeightClass } from '../../lib/resolve-weight-class';

export function useWeightClass() {
    const router = useRouter();
    const { weightClass } = useLocalSearchParams<{
        weightClass?: string | string[];
    }>();

    return {
        weightClass: resolveWeightClass(weightClass),
        selectWeightClass: (value: string) =>
            router.setParams({ weightClass: value }),
    };
}
