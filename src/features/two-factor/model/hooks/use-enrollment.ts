import { useSyncExternalStore } from 'react';

import {
    getEnrollment,
    subscribeEnrollment,
} from '@/features/two-factor/model/enrollment-store';

export function useEnrollment() {
    return useSyncExternalStore(subscribeEnrollment, getEnrollment);
}
