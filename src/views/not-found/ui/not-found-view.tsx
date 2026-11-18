import { router } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

// Centred, no insets: shown full screen (unknown route) and inside a screen
// under the header (entity not found).
export function NotFoundView() {
    return (
        <View className="bg-background flex-1 items-center justify-center gap-6 px-6">
            <View>
                <Text
                    role="heading"
                    className="text-center text-2xl font-semibold"
                >
                    Page Not Found
                </Text>
                <Text className="text-muted-foreground mt-2 text-center">
                    The page you are looking for does not exist or has been
                    removed.
                </Text>
            </View>
            <Button onPress={() => router.replace('/')}>Go Home</Button>
        </View>
    );
}
