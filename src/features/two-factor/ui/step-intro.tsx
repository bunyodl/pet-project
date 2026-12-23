import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

interface StepIntroProps {
    title: string;
    body: string;
}

export function StepIntro({ title, body }: StepIntroProps) {
    return (
        <View className="gap-2">
            <Text role="heading" aria-level={1} className="text-title font-bold">
                {title}
            </Text>
            <Text className="text-body-lg text-text-secondary leading-normal">{body}</Text>
        </View>
    );
}
