import { Link, useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

const MIN_TOP_PADDING = 56;

export function SignUpHeader({ redirectTo }: { redirectTo: string }) {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const goBack = () =>
        router.canGoBack() ? router.back() : router.replace(routes.welcome);

    return (
        <View
            className="flex-row items-center justify-between px-4"
            style={{ paddingTop: Math.max(insets.top, MIN_TOP_PADDING) }}
        >
            <IconButton icon={ArrowLeft} label="Back" onPress={goBack} />
            <FeatureGate name="signIn">
                <Link href={routes.signIn(redirectTo)} replace asChild>
                    <Pressable
                        role="link"
                        className="min-h-11 justify-center px-1"
                    >
                        <Text className="text-body text-text-secondary">
                            Have an account?{' '}
                            <Text className="text-primary-text font-semibold">
                                Sign In
                            </Text>
                        </Text>
                    </Pressable>
                </Link>
            </FeatureGate>
        </View>
    );
}
