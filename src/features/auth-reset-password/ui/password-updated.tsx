import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Typography } from '@/shared/ui/typography-comp';

export function PasswordUpdated() {
    const router = useRouter();

    return (
        <View className="flex-1">
            <View className="flex-1 items-center px-6 pt-44.5">
                <View className="bg-win-soft size-30 items-center justify-center rounded-full">
                    <View className="bg-win-bg size-24 items-center justify-center rounded-full">
                        <Icon
                            as={Check}
                            strokeWidth={2.4}
                            className="text-win size-11"
                        />
                    </View>
                </View>
                <Typography
                    variant="title"
                    as="h1"
                    className="mt-7 text-center"
                >
                    Password Updated
                </Typography>
                <Typography
                    variant="body-lg"
                    className="text-text-secondary mt-3 text-center"
                >
                    You're all set. Sign in with your new password. We signed
                    you out on other devices to keep your account safe.
                </Typography>
            </View>
            <View className="px-6 pb-10">
                <Button
                    size="cta"
                    onPress={() => router.replace(routes.signIn())}
                >
                    Back to Sign In
                </Button>
            </View>
        </View>
    );
}
