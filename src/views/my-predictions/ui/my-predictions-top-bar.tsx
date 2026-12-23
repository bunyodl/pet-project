import { useRouter } from 'expo-router';
import SlidersHorizontal from 'lucide-react-native/icons/sliders-horizontal';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { IconButton } from '@/shared/ui/icon-button';
import { ScreenHeader } from '@/shared/ui/screen-header';

export function MyPredictionsTopBar() {
    const router = useRouter();
    const { enabled: settingsOn } = useFeature('predictionSettings');

    return (
        <View className="flex-row items-end justify-between gap-3 px-4">
            <ScreenHeader
                backLabel="Profile"
                className="flex-1"
                onBack={() => router.navigate(routes.me)}
            />
            {settingsOn ? (
                <IconButton
                    icon={SlidersHorizontal}
                    label="Prediction settings"
                    onPress={() => router.push(routes.settings.predictions)}
                />
            ) : null}
        </View>
    );
}
