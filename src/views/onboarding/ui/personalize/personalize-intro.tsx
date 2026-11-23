import { View } from 'react-native';

import { INTRO_TEXT_CLASS } from '@/views/onboarding/config/personalize/personalize-style';

import { Text } from '@/shared/ui/text';

export function PersonalizeIntro() {
    return (
        <View className="gap-2">
            <Text
                role="heading"
                aria-level={1}
                className="text-title font-bold"
            >
                Make It Yours
            </Text>
            <Text className={INTRO_TEXT_CLASS}>
                Pick a few favorites and we’ll shape your Home feed around them.
                You can change this anytime.
            </Text>
        </View>
    );
}
