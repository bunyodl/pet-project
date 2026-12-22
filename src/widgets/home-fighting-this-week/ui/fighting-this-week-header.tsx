import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function FightingThisWeekHeader() {
    return (
        <View className="flex-row items-center justify-between px-4">
            <Text
                role="heading"
                aria-level={2}
                className="text-section font-semibold"
            >
                Fighting This Week
            </Text>
            <Link href={routes.eventsHub} asChild>
                <Pressable role="link" className="min-h-11 justify-center">
                    <Text className="text-body-sm text-primary-text font-medium">
                        All Events
                    </Text>
                </Pressable>
            </Link>
        </View>
    );
}
