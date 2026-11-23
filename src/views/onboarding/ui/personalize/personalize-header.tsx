import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui/text';

export function PersonalizeHeader() {
    const router = useRouter();

    return (
        <View className="items-end px-4 pt-14">
            <Pressable
                role="link"
                onPress={() => router.replace('/')}
                className="min-h-11 justify-center active:opacity-70"
            >
                <Text className="text-body text-primary font-medium">Skip</Text>
            </Pressable>
        </View>
    );
}
