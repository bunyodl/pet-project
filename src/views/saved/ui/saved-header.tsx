import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function SavedHeader() {
    const router = useRouter();

    return (
        <View className="gap-2 px-4">
            <ScreenHeader
                backLabel="Profile"
                onBack={() => router.navigate(routes.me)}
            />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Saved
            </Text>
        </View>
    );
}
