import { OpenAppStep } from '@/views/two-factor/open-app/ui/open-app-step';

import { EnrollmentGate } from '@/features/two-factor';

export function TwoFactorOpenApp() {
    return (
        <EnrollmentGate>
            {({ otpauthUri }) => <OpenAppStep otpauthUri={otpauthUri} />}
        </EnrollmentGate>
    );
}
