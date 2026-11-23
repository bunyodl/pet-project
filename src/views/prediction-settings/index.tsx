import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { usePredictionSettings } from '@/features/prediction-settings';

import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

import { visibleGroups } from './lib/visible-groups';
import { SettingsGroupSection } from './ui/settings-group-section';

function goBack() {
    if (router.canGoBack()) {
        router.back();
    } else {
        router.replace(routes.settings.index);
    }
}

export function PredictionSettingsPage() {
    const { settings, setSetting } = usePredictionSettings();

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-surface-subtle flex-1"
                contentContainerClassName="pb-10"
            >
                <View className="gap-2 px-4">
                    <ScreenHeader onBack={goBack} backLabel="Settings" />
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-display font-semibold"
                    >
                        Predictions
                    </Text>
                </View>
                <View className="gap-5.5 px-4 pt-5.5">
                    {visibleGroups().map(group => (
                        <SettingsGroupSection
                            key={group.title}
                            group={group}
                            settings={settings}
                            onChange={setSetting}
                        />
                    ))}
                </View>
                <Text className="text-caption text-text-muted mx-5 mt-4">
                    Predicting is unlimited. Settings sync with your account on
                    greyball.com.
                </Text>
            </ScrollView>
        </ScreenEnter>
    );
}
