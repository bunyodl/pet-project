import { userQueryKeys } from '@/shared/lib/user-query-keys';

export const securityQueryKeys = {
    sessions: () => [...userQueryKeys.all, 'sessions'] as const,
} as const;
