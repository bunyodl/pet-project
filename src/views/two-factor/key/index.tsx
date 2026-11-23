import { useRouter } from 'expo-router';

import { CopyBox } from '@/views/two-factor/key/ui/copy-box';
import { KeyChips } from '@/views/two-factor/key/ui/key-chips';

import {
    EnrollmentGate,
    StepIntro,
    StepScreen,
    TextLink,
    useBackToStart,
} from '@/features/two-factor';

import { useGetCurrentUser } from '@/entities/user';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function TwoFactorKey() {
    const router = useRouter();
    const backToStart = useBackToStart();
    const { data: user } = useGetCurrentUser();

    return (
        <EnrollmentGate>
            {({ setupKey }) => (
                <StepScreen
                    backLabel="Back"
                    onBack={backToStart}
                    step={1}
                    footer={
                        <>
                            <Button
                                onPress={() =>
                                    router.push(routes.twoFactor.verify)
                                }
                            >
                                Continue
                            </Button>
                            <TextLink
                                label="Show QR code instead"
                                onPress={() =>
                                    router.replace(routes.twoFactor.qr)
                                }
                            />
                        </>
                    }
                >
                    <StepIntro
                        title="Enter the Setup Key"
                        body="In your authenticator, choose “Enter a setup key” and copy these two values in."
                    />
                    <CopyBox
                        label="Account name"
                        value={`Greyball (${user?.email ?? ''})`}
                    />
                    <CopyBox label="Setup key" value={setupKey} monospace />
                    <KeyChips />
                    <Text className="text-caption text-text-muted leading-normal">
                        Spaces don’t matter. Some apps call the key a “secret”.
                    </Text>
                </StepScreen>
            )}
        </EnrollmentGate>
    );
}
