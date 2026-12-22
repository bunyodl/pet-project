import { useRouter } from 'expo-router';
import { Clock } from 'lucide-react-native';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Typography } from '@/shared/ui/typography-comp';

export function ExpiredLink() {
    const router = useRouter();

    return (
        <View className="flex-1">
            <View className="flex-1 items-center px-6 pt-22.5">
                <View className="bg-gold-bg size-22 items-center justify-center rounded-full">
                    <Icon
                        as={Clock}
                        stroke="light"
                        className="text-gold-text size-10"
                    />
                </View>
                <Typography
                    variant="title"
                    as="h1"
                    className="mt-7 text-center"
                >
                    This Link Has Expired
                </Typography>
                <Typography
                    variant="body-lg"
                    className="text-text-secondary mt-3 text-center"
                >
                    Reset links work for 30 minutes and only once. Request a
                    fresh one and use it soon after it arrives.
                </Typography>
            </View>
            <View className="gap-2.5 px-6 pb-10">
                <Button
                    size="cta"
                    onPress={() => router.replace(routes.forgotPassword)}
                >
                    Send a New Link
                </Button>
                <FeatureGate name="signIn">
                    <Button
                        variant="link"
                        className="h-12 w-full"
                        textClassName="text-body font-medium"
                        onPress={() => router.replace(routes.signIn())}
                    >
                        Back to Sign In
                    </Button>
                </FeatureGate>
            </View>
        </View>
    );
}
