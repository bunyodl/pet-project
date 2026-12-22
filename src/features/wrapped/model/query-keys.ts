export const wrappedQueryKeys = {
    all: ['wrapped'] as const,
    inviteDismissed: (scope: string) =>
        [...wrappedQueryKeys.all, 'invite-dismissed', scope] as const,
};
