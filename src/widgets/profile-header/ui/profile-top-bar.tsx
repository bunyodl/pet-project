import { Link } from 'expo-router';
import Settings from 'lucide-react-native/icons/settings';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';

import { BellButton } from './bell-button';

export function ProfileTopBar() {
    return (
        <View className="min-h-11 flex-row justify-end gap-2 px-4">
            <FeatureGate name="notificationsFeed">
                <BellButton />
            </FeatureGate>
            <FeatureGate name="profileSettings">
                <Link href={routes.settings.index} asChild>
                    <IconButton icon={Settings} label="Settings" />
                </Link>
            </FeatureGate>
        </View>
    );
}
