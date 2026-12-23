import { Link, useRouter } from 'expo-router';
import Settings2 from 'lucide-react-native/icons/settings-2';
import { Pressable, View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

interface NotificationsHeaderProps {
    onMarkAllRead: () => void;
}

export function NotificationsHeader({ onMarkAllRead }: NotificationsHeaderProps) {
    const router = useRouter();

    return (
        <View className="gap-2">
            <View className="flex-row items-end justify-between">
                <ScreenHeader
                    backLabel="Home"
                    onBack={() => router.navigate(routes.home)}
                    className="flex-1"
                />
                <FeatureGate name="pushNotifications">
                    <Link href={routes.settings.notifications} asChild>
                        <IconButton
                            icon={Settings2}
                            label="Notification settings"
                            className="border-0 bg-transparent"
                        />
                    </Link>
                </FeatureGate>
            </View>
            <View className="flex-row items-center justify-between gap-3">
                <Text role="heading" aria-level={1} className="text-display font-semibold">
                    Notifications
                </Text>
                <Pressable
                    role="button"
                    onPress={onMarkAllRead}
                    className="min-h-11 justify-center active:opacity-70"
                >
                    <Text className="text-body-sm text-primary font-medium">Mark All Read</Text>
                </Pressable>
            </View>
        </View>
    );
}
