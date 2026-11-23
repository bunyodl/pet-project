import { View } from 'react-native';

import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

export function SignInHeading() {
    return (
        <View className="gap-2">
            <View className="mb-2 self-start">
                <Logo variant="g" height={40} />
            </View>
            <Typography as="h1" variant="title" className="leading-[1.21]">
                Welcome Back
            </Typography>
            <Text className="text-text-secondary leading-[1.21]">
                Sign in to sync your fighters and saved events.
            </Text>
        </View>
    );
}
