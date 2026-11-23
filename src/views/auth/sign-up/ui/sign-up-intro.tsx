import { View } from 'react-native';

import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

export function SignUpIntro() {
    return (
        <View className="gap-2">
            <View className="mb-2 self-start">
                <Logo variant="wordmark" height={40} />
            </View>
            <Typography variant="title" role="heading" aria-level={1}>
                Create Your Account
            </Typography>
            <Text className="text-body-lg text-text-secondary">
                Free to join. Takes under a minute.
            </Text>
        </View>
    );
}
