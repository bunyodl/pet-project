import { Link } from 'expo-router';
import Bell from 'lucide-react-native/icons/bell';
import { View } from 'react-native';

import { useUnreadCount } from '@/features/notifications-feed';

import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';

export function BellButton() {
    const hasUnread = useUnreadCount() > 0;

    return (
        <View className="relative">
            <Link href={routes.notifications} asChild>
                <IconButton icon={Bell} label="Notifications" />
            </Link>
            {hasUnread ? (
                <View
                    aria-hidden
                    pointerEvents="none"
                    className="bg-loss border-background rounded-pill absolute top-2.25 right-2.5 size-2.25 border-2"
                />
            ) : null}
        </View>
    );
}
