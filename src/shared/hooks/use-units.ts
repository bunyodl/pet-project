import { useSyncExternalStore } from 'react';

import {
    getUnitPreference,
    subscribeUnitPreference,
} from '@/shared/lib/units/unit-preference-store';
import {
    resolveUnitSystem,
    type UnitSystem,
} from '@/shared/lib/units/unit-system';

export function useUnits(): UnitSystem {
    const preference = useSyncExternalStore(
        subscribeUnitPreference,
        getUnitPreference,
        getUnitPreference,
    );
    return resolveUnitSystem(preference);
}
