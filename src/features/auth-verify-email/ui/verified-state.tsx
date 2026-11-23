import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { useLeaveAuthFlow } from '@/entities/user';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Typography } from '@/shared/ui/typography-comp';

export function VerifiedState({ firstName }: { firstName: string | null }) {
    const leave = useLeaveAuthFlow();

    return (
        <View className="flex-1">
            <View className="flex-1 items-center px-6 pt-37.5">
                <View className="bg-win-bg size-22 items-center justify-center rounded-full">
                    <Icon
                        as={Check}
                        strokeWidth={2.4}
                        className="text-win size-10"
                    />
                </View>
                <Typography
                    variant="title"
                    as="h1"
                    className="mt-7 text-center"
                >
                    {firstName ? `You’re In, ${firstName}` : 'You’re In'}
                </Typography>
                <Typography
                    variant="body-lg"
                    className="text-text-secondary mt-3 text-center"
                >
                    Your email is confirmed. Let’s pick a few fighters to
                    follow.
                </Typography>
            </View>
            <View className="px-6 pb-10">
                <Button
                    size="cta"
                    onPress={() =>
                        leave(
                            isFeatureEnabled('personalize')
                                ? routes.personalize
                                : routes.home,
                        )
                    }
                >
                    Continue
                </Button>
            </View>
        </View>
    );
}
