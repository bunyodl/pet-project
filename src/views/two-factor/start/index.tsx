import { useRouter } from 'expo-router';

import { MethodList } from '@/views/two-factor/start/ui/method-list';
import { ShieldTile } from '@/views/two-factor/start/ui/shield-tile';

import {
    StepIntro,
    StepScreen,
    useStartEnrollment,
} from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function TwoFactorStart() {
    const router = useRouter();
    const startWith = useStartEnrollment();

    return (
        <StepScreen
            backLabel="Security"
            onBack={() => router.dismissTo(routes.settings.security)}
        >
            <ShieldTile />
            <StepIntro
                title="Two-Factor Authentication"
                body="After your password, you’ll also enter a 6-digit code from an authenticator app. Even with your password, nobody gets in without your phone."
            />
            <MethodList onPick={startWith} />
            <Text className="text-caption text-text-muted leading-normal">
                Works with Google Authenticator, Microsoft Authenticator,
                1Password, Authy and others.
            </Text>
        </StepScreen>
    );
}
