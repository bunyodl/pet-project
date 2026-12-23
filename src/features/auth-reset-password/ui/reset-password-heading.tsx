import { View } from 'react-native';

import { Typography } from '@/shared/ui/typography-comp';

export function ResetPasswordHeading({ email }: { email?: string }) {
    return (
        <View className="gap-2">
            <Typography variant="title" as="h1">
                Set a New Password
            </Typography>
            <Typography variant="body-lg" className="text-text-secondary">
                {email ? `For ${email}. ` : ''}Pick something you haven’t used here before.
            </Typography>
        </View>
    );
}
