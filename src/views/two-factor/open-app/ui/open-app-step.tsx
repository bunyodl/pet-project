import { useRouter } from 'expo-router';
import { ExternalLink } from 'lucide-react-native';
import { Platform } from 'react-native';

import { useOpenAuthenticator } from '@/views/two-factor/open-app/model/hooks/use-open-authenticator';
import { AppHandoffCard } from '@/views/two-factor/open-app/ui/app-handoff-card';

import { StepIntro, StepScreen, TextLink, useBackToStart } from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

const STORE_NAME = Platform.OS === 'android' ? 'Play Store' : 'App Store';

interface OpenAppStepProps {
    otpauthUri: string;
}

export function OpenAppStep({ otpauthUri }: OpenAppStepProps) {
    const router = useRouter();
    const backToStart = useBackToStart();
    const { missing, open } = useOpenAuthenticator(otpauthUri);

    return (
        <StepScreen
            backLabel="Back"
            onBack={backToStart}
            step={1}
            footer={
                <>
                    <Button variant="outline" onPress={() => router.push(routes.twoFactor.verify)}>
                        I’ve Added It · Continue
                    </Button>
                    <TextLink
                        label="Show QR code instead"
                        onPress={() => router.replace(routes.twoFactor.qr)}
                    />
                    <TextLink
                        label="Enter setup key instead"
                        onPress={() => router.replace(routes.twoFactor.key)}
                    />
                </>
            }
        >
            <StepIntro
                title="Open Your Authenticator"
                body="Tap the button. Your authenticator app opens and adds “Greyball” on its own. Then come back here."
            />
            <AppHandoffCard />
            <Button onPress={open}>
                <Icon as={ExternalLink} />
                Open Authenticator App
            </Button>
            <Text className="text-caption text-text-muted text-center">
                Opens your phone’s default code app. Or copy the setup key.
            </Text>
            {missing ? (
                <Banner message="No authenticator found. Install one or use the QR code or setup key." />
            ) : null}
            <Text className="text-caption text-text-muted leading-normal">
                No authenticator yet? Install Google Authenticator or Microsoft Authenticator from
                the {STORE_NAME} first.
            </Text>
        </StepScreen>
    );
}
