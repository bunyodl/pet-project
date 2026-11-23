import { userQueryKeys } from '@/shared/lib/user-query-keys';

export const twoFactorQueryKeys = {
    status: (userId: string) =>
        [...userQueryKeys.all, 'two-factor', userId, 'status'] as const,
} as const;
