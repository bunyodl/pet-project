import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { LARGE_TITLE } from '../config/auth-gate-style';

interface AuthGateHeadingProps {
    title: string;
    body: string;
    large: boolean;
}

export function AuthGateHeading({ title, body, large }: AuthGateHeadingProps) {
    return (
        <View className="gap-1.5">
            <Text
                role="heading"
                className={cn('text-section leading-[1.21] font-semibold', large && LARGE_TITLE)}
            >
                {title}
            </Text>
            <Text className="text-body text-text-secondary">{body}</Text>
        </View>
    );
}
