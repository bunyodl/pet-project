import { useRouter } from 'expo-router';

import { QrCode } from '@/views/two-factor/qr/ui/qr-code';

import {
    EnrollmentGate,
    StepIntro,
    StepScreen,
    TextLink,
    useBackToStart,
} from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function TwoFactorQr() {
    const router = useRouter();
    const backToStart = useBackToStart();

    return (
        <EnrollmentGate>
            {({ otpauthUri }) => (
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
                                label="Can’t scan? Enter setup key"
                                onPress={() =>
                                    router.replace(routes.twoFactor.key)
                                }
                            />
                        </>
                    }
                >
                    <StepIntro
                        title="Scan the QR Code"
                        body="Open the authenticator on your other device, tap “+” or “Add account”, then scan this code."
                    />
                    <QrCode value={otpauthUri} />
                    <Text className="text-caption text-text-muted text-center">
                        Keep this screen private. Anyone who scans it can make
                        your codes.
                    </Text>
                </StepScreen>
            )}
        </EnrollmentGate>
    );
}
