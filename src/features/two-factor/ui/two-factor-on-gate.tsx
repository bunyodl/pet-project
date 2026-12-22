import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { useTwoFactorStatus } from '@/features/two-factor/model/hooks/use-two-factor-status';

import type { TwoFactorStatus } from '@/shared/api/mock/two-factor/two-factor';
import { routes } from '@/shared/config/routes';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';

import { TwoFactorSkeleton } from './two-factor-skeleton';

type TwoFactorOnGateProps = {
    children: (status: TwoFactorStatus) => ReactNode;
};

export function TwoFactorOnGate({ children }: TwoFactorOnGateProps) {
    const { data: status, isError, refetch } = useTwoFactorStatus();

    if (status === undefined) {
        return isError ? (
            <ServerErrorEmptyState
                errorCode="TWO_FACTOR_STATUS"
                onRetry={refetch}
            />
        ) : (
            <TwoFactorSkeleton />
        );
    }
    if (!status.enabled) return <Redirect href={routes.settings.security} />;
    return children(status);
}
