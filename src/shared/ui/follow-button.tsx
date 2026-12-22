import { Check, Clock, Plus } from 'lucide-react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Pill } from '@/shared/ui/pill';

const SYNC_NOTE = ', will sync when you are back online';

type FollowButtonProps = {
    following: boolean;
    onPress: () => void;
    size: 'profile' | 'list';
    variant?: 'primary' | 'ink';
    queued?: boolean;
    label?: string;
    className?: string;
};

function FollowButton({
    following,
    onPress,
    size,
    variant = 'primary',
    queued = false,
    label,
    className,
}: FollowButtonProps) {
    if (!isFeatureEnabled('follow')) {
        return null;
    }

    const text = following ? 'Following' : 'Follow';
    const waiting = following && queued;
    const a11yLabel = `${label ?? text}${waiting ? SYNC_NOTE : ''}`;
    const clock = waiting ? (
        <Icon
            as={Clock}
            strokeWidth={2.2}
            className="text-text-muted size-3.5"
        />
    ) : null;

    if (size === 'list') {
        return (
            <Pill
                variant={following ? 'off' : 'primary'}
                pressed={following}
                aria-label={a11yLabel}
                onPress={onPress}
                className={className}
            >
                {text}
                {clock}
            </Pill>
        );
    }

    return (
        <Button
            size="xl"
            variant={following ? 'outline' : variant}
            aria-checked={following}
            aria-label={a11yLabel}
            onPress={onPress}
            className={cn(
                following && 'bg-surface active:opacity-70',
                className,
            )}
        >
            <Icon
                as={following ? Check : Plus}
                strokeWidth={following ? 2.4 : 2.2}
            />
            {text}
            {clock}
        </Button>
    );
}

export type { FollowButtonProps };
export { FollowButton };
