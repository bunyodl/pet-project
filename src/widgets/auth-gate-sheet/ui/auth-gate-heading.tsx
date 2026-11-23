import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type AuthGateHeadingProps = {
    title: string;
    body: string;
    large: boolean;
};

const LARGE_TITLE = 'text-[22px] font-bold';

export function AuthGateHeading({ title, body, large }: AuthGateHeadingProps) {
    return (
        <View className="gap-1.5">
            <Text
                role="heading"
                className={cn(
                    'text-section leading-[1.21] font-semibold',
                    large && LARGE_TITLE,
                )}
            >
                {title}
            </Text>
            <Text className="text-body text-text-secondary">{body}</Text>
        </View>
    );
}
