import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { PersonalizeContent } from '@/views/onboarding/ui/personalize/personalize-content';
import { PersonalizeHeader } from '@/views/onboarding/ui/personalize/personalize-header';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function PersonalizeView() {
    return (
        <View className="bg-background flex-1">
            <StatusBar style="dark" />
            <ScreenEnter>
                <PersonalizeHeader />
                <PersonalizeContent />
            </ScreenEnter>
        </View>
    );
}
