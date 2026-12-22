import { useRouter } from 'expo-router';
import { Bookmark } from 'lucide-react-native';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function SavedEventsEmpty() {
    const router = useRouter();

    return (
        <View className="items-center gap-3 px-4 pt-22.5">
            <View className="bg-primary-tint greyball-hero-border size-18 items-center justify-center">
                <Icon
                    as={Bookmark}
                    stroke="light"
                    className="text-primary size-7.5"
                />
            </View>
            <Text
                role="heading"
                aria-level={2}
                className="text-section text-ink mt-1 text-center font-semibold"
            >
                No Saved Events Yet
            </Text>
            <Text className="text-body text-text-muted text-center">
                Tap the bookmark on any event to keep it here and get a reminder
                before it starts.
            </Text>
            <Button
                size="xl"
                className="mt-2.5"
                onPress={() => router.push(routes.eventsHub)}
            >
                Browse Events
            </Button>
        </View>
    );
}
