import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import {
    DEFAULT_UNIT_PREFERENCE,
    isUnitPreference,
    type UnitPreference,
} from '@/shared/lib/units/unit-system';

export const UNIT_PREFERENCE_STORAGE_KEY = 'greyball.unit-preference';

const listeners = new Set<() => void>();
let preference: UnitPreference = DEFAULT_UNIT_PREFERENCE;
let chosenBeforeLoad = false;

function emit() {
    for (const listener of listeners) {
        listener();
    }
}

const loaded = queryCacheStorage
    .getItem(UNIT_PREFERENCE_STORAGE_KEY)
    .then(stored => {
        if (chosenBeforeLoad || !isUnitPreference(stored)) {
            return;
        }
        preference = stored;
        emit();
    })
    .catch(reportError);

export function subscribeUnitPreference(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export function getUnitPreference(): UnitPreference {
    return preference;
}

export async function setUnitPreference(next: UnitPreference): Promise<void> {
    chosenBeforeLoad = true;
    preference = next;
    emit();
    await loaded;
    await queryCacheStorage.setItem(UNIT_PREFERENCE_STORAGE_KEY, next).catch(reportError);
}
