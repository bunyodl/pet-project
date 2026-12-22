import { organizationQueryKeys } from '@/entities/organization';

export const organizationViewKeys = {
    roster: (organizationSlug: string) =>
        [
            ...organizationQueryKeys.detail({ organizationSlug }),
            'roster',
        ] as const,
};
