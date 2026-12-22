import { useSyncExternalStore } from 'react';

import {
    getUnitPreference,
    setUnitPreference,
    subscribeUnitPreference,
} from '@/shared/lib/units/unit-preference-store';

export function useUnitPreference() {
    const preference = useSyncExternalStore(
        subscribeUnitPreference,
        getUnitPreference,
        getUnitPreference,
    );

    return { preference, choose: setUnitPreference };
}
