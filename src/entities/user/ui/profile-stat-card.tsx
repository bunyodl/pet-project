import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface ProfileStatCardProps {
    label: string;
    value: string;
    className?: string;
}

export function ProfileStatCard({
    label,
    value,
    className,
}: ProfileStatCardProps) {
    return (
        <View
            className={cn(
                'border-border bg-card flex-col gap-1 rounded-lg border p-4',
                className,
            )}
        >
            <Text className="text-secondary/70 text-xs font-medium">
                {label}
            </Text>
            <Text className="text-foreground text-xl font-semibold">
                {value}
            </Text>
        </View>
    );
}
