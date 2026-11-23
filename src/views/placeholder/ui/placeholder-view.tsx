import { View } from 'react-native';

import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';
import { TypographyH1 } from '@/shared/ui/typography';

export function PlaceholderView({ title }: { title: string }) {
    return (
        <ScreenEnter>
            <View className="flex-1 items-center justify-center gap-4 px-6">
                <TypographyH1 className="text-center">{title}</TypographyH1>
                <Text className="text-text-muted">Coming soon</Text>
            </View>
        </ScreenEnter>
    );
}
