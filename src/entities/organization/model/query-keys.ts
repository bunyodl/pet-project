import type { GetOrganizationDetailsRequest } from '../api/contracts/get-organization-details.contract';
import type { GetOrganizationEventsRequest } from '../api/contracts/get-organization-events.contract';
import type { GetOrganizationsRequest } from '../api/contracts/get-organizations.contract';

type OrganizationEventsQueryParams = Omit<GetOrganizationEventsRequest, 'offset' | 'limit'>;

export const organizationQueryKeys = {
    all: ['organization'] as const,
    lists: () => [...organizationQueryKeys.all, 'list'] as const,
    list: (params: GetOrganizationsRequest = {}) =>
        [...organizationQueryKeys.lists(), params] as const,
    search: (query: string) =>
        [...organizationQueryKeys.lists(), 'search', 'infinite', query] as const,
    details: () => [...organizationQueryKeys.all, 'detail'] as const,
    detail: (params: GetOrganizationDetailsRequest) =>
        [...organizationQueryKeys.details(), params.organizationSlug] as const,
    events: () => [...organizationQueryKeys.all, 'event'] as const,
    infiniteEvents: (params: OrganizationEventsQueryParams) =>
        [
            ...organizationQueryKeys.events(),
            'infinite',
            params.organizationSlug,
            params.status,
        ] as const,
    eventsList: (params: GetOrganizationEventsRequest) =>
        [
            ...organizationQueryKeys.events(),
            'list',
            params.organizationSlug,
            params.status,
            params.limit ?? null,
            params.offset ?? null,
        ] as const,
} as const;
