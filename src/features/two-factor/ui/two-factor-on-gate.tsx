import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { useTwoFactorStatus } from '@/features/two-factor/model/hooks/use-two-factor-status';

import type { TwoFactorStatus } from '@/shared/api/mock/two-factor/two-factor';
import { routes } from '@/shared/config/routes';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';

import { TwoFactorStepSkeleton } from './two-factor-step-skeleton';

type TwoFactorOnGateProps = {
    children: (status: TwoFactorStatus) => ReactNode;
    skeleton?: ReactNode;
};

export function TwoFactorOnGate({
    children,
    skeleton = <TwoFactorStepSkeleton />,
}: TwoFactorOnGateProps) {
    const { data: status, isError, refetch } = useTwoFactorStatus();

    if (status === undefined) {
        return isError ? (
            <ServerErrorEmptyState
                errorCode="TWO_FACTOR_STATUS"
                onRetry={refetch}
            />
        ) : (
            skeleton
        );
    }
    if (!status.enabled) return <Redirect href={routes.settings.security} />;
    return children(status);
}
