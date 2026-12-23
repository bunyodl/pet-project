export const verifyEmailQueryKeys = {
    all: ['verify-email'] as const,
    token: (token: string | undefined) => [...verifyEmailQueryKeys.all, token] as const,
} as const;
