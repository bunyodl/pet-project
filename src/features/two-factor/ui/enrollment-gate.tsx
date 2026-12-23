import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';

import { useEnrollment } from '@/features/two-factor/model/hooks/use-enrollment';

import type { TwoFactorEnrollment } from '@/shared/api/mock/two-factor/two-factor';
import { routes } from '@/shared/config/routes';

interface EnrollmentGateProps {
    children: (enrollment: TwoFactorEnrollment) => ReactNode;
}

export function EnrollmentGate({ children }: EnrollmentGateProps) {
    const enrollment = useEnrollment();
    if (enrollment === null) {
        return <Redirect href={routes.twoFactor.start} />;
    }
    return children(enrollment);
}
