import { Clock } from 'lucide-react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';

type QueuedClockBadgeProps = {
    className?: string;
};

function QueuedClockBadge({ className }: QueuedClockBadgeProps) {
    return (
        <View
            role="img"
            aria-label="Waiting to sync"
            className={cn(
                'rounded-pill border-border bg-background absolute -right-0.75 -bottom-0.75 size-4.5 items-center justify-center border',
                className,
            )}
        >
            <Icon
                as={Clock}
                strokeWidth={2.2}
                className="text-text-muted size-3"
            />
        </View>
    );
}

export type { QueuedClockBadgeProps };
export { QueuedClockBadge };
