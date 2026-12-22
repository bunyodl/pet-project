import type { OrganizationRoster } from '@/shared/api/mock/organization-roster/organization-roster';
import { organizationRosterData } from '@/shared/api/mock/organization-roster/organization-roster-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getOrganizationRoster(): Promise<OrganizationRoster> {
    if (getFeatureSource('organizationRoster') === 'mock') {
        return withLatency(organizationRosterData);
    }
    return Promise.reject(new Error('Organization rosters have no API yet.'));
}
