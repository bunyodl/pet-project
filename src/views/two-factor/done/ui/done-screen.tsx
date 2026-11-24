import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { StepScreen } from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function DoneScreen() {
    const router = useRouter();
    const toSecurity = () => router.dismissTo(routes.settings.security);

    return (
        <StepScreen
            backLabel="Security"
            onBack={toSecurity}
            footer={<Button onPress={toSecurity}>Done</Button>}
        >
            <View className="mt-15 items-center gap-4">
                <View
                    aria-hidden
                    className="bg-win-bg greyball-tile-border size-16 items-center justify-center"
                >
                    <Icon
                        as={Check}
                        className="text-win size-[30px]"
                        stroke="light"
                    />
                </View>
                <Text
                    role="heading"
                    aria-level={1}
                    className="text-title font-bold"
                >
                    Two-Factor Is On
                </Text>
                <Text className="text-body-lg text-text-secondary text-center leading-normal">
                    Next time you sign in on a new device, we’ll ask for a code
                    from your authenticator.
                </Text>
            </View>
        </StepScreen>
    );
}
