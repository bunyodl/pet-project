import { useSyncExternalStore } from 'react';

import {
    getUnitPreference,
    subscribeUnitPreference,
} from '@/shared/lib/units/unit-preference-store';
import type { UnitPreference } from '@/shared/lib/units/unit-system';

export function useUnitPreference(): UnitPreference {
    return useSyncExternalStore(
        subscribeUnitPreference,
        getUnitPreference,
        getUnitPreference,
    );
}
