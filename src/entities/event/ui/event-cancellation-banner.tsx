import { Ban } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface EventCancellationBannerProps {
    className?: string;
}

/**
 * Full-width notice shown on the event detail page when the event is cancelled.
 */
export function EventCancellationBanner({
    className,
}: EventCancellationBannerProps) {
    return (
        <View
            role="status"
            className={cn(
                'border-destructive-strong bg-destructive-strong/10 w-full flex-row items-start gap-2 rounded-lg border px-4 py-3',
                className,
            )}
        >
            <Icon
                as={Ban}
                className="text-destructive-strong size-4 shrink-0"
            />
            <Text className="text-destructive-strong text-xs leading-4 font-medium">
                This event has been cancelled.
            </Text>
        </View>
    );
}
