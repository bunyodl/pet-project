import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type ShareSectionProps = {
    title: string;
    className?: string;
    children: ReactNode;
};

export function ShareSection({
    title,
    className,
    children,
}: ShareSectionProps) {
    return (
        <View className={cn('gap-2', className)}>
            <Text
                role="heading"
                aria-level={2}
                className="text-body text-ink font-semibold"
            >
                {title}
            </Text>
            {children}
        </View>
    );
}
