import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function RecentResultsHeader() {
    return (
        <View className="flex-row items-center justify-between">
            <Text
                role="heading"
                aria-level={2}
                className="text-section font-semibold"
            >
                Recent Results
            </Text>
            <Link href={routes.eventsHub} asChild>
                <Pressable role="link" className="min-h-11 justify-center">
                    <Text className="text-body-sm text-primary-text font-medium">
                        All Results
                    </Text>
                </Pressable>
            </Link>
        </View>
    );
}
