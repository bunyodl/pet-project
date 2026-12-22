import type { ProfileAttended } from '@/shared/api/mock/profile-attended/profile-attended';
import { profileAttendedData } from '@/shared/api/mock/profile-attended/profile-attended-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getProfileAttended(): Promise<ProfileAttended> {
    if (getFeatureSource('profileAttended') === 'mock') {
        return withLatency(profileAttendedData);
    }
    return Promise.reject(new Error('Attended events have no API yet.'));
}
