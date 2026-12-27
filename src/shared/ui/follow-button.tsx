import Check from 'lucide-react-native/icons/check';
import Clock from 'lucide-react-native/icons/clock';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { SYNC_NOTE } from '@/shared/config/kit/follow-button';
import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Pill } from '@/shared/ui/pill';

interface FollowButtonProps {
    following: boolean;
    onPress: () => void;
    size: 'profile' | 'list';
    variant?: 'primary' | 'ink';
    queued?: boolean;
    label?: string;
    className?: string;
    ref?: FocusTarget;
}

function FollowButton({
    following,
    onPress,
    size,
    variant = 'primary',
    queued = false,
    label,
    className,
    ref,
}: FollowButtonProps) {
    if (!isFeatureEnabled('follow')) {
        return null;
    }

    const text = following ? 'Following' : 'Follow';
    const waiting = following && queued;
    const a11yLabel = `${label ?? text}${waiting ? SYNC_NOTE : ''}`;
    const clock = waiting ? (
        <Icon as={Clock} strokeWidth={2.2} className="text-text-muted size-3.5" />
    ) : null;

    if (size === 'list') {
        return (
            <Pill
                ref={ref}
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
            ref={ref}
            size="xl"
            variant={following ? 'outline' : variant}
            aria-checked={following}
            aria-label={a11yLabel}
            onPress={onPress}
            className={cn(following && 'bg-surface active:opacity-70', className)}
        >
            {following ? <Icon as={Check} strokeWidth={2.4} /> : null}
            {text}
            {clock}
        </Button>
    );
}

export type { FollowButtonProps };
export { FollowButton };
