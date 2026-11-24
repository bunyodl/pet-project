import { View } from 'react-native';

import type { FollowKind } from '@/shared/api/mock/follow/follow';
import { useFeature } from '@/shared/hooks/use-feature';
import { cn } from '@/shared/lib/class-names/cn';
import { FollowButton } from '@/shared/ui/follow-button';
import { FollowOrgPrompt } from '@/shared/ui/follow-org-prompt';

import {
    type FollowGuard,
    useFollowAction,
} from '../model/hooks/use-follow-action';
import { UnfollowDialog } from './unfollow-dialog';

type FollowActionProps = {
    kind: FollowKind;
    slug: string;
    name: string;
    meta: string;
    avatarUri: string | null;
    size: 'profile' | 'list';
    guard: FollowGuard;
    className?: string;
};

export function FollowAction({
    kind,
    slug,
    name,
    meta,
    avatarUri,
    size,
    guard,
    className,
}: FollowActionProps) {
    const { enabled } = useFeature('follow');
    const action = useFollowAction(
        { kind, slug, name, meta, avatarUri },
        size,
        guard,
    );

    if (!enabled) return null;

    return (
        <View className={cn('gap-3', className)}>
            <FollowButton
                size={size}
                following={action.following}
                queued={action.queued}
                label={`${action.following ? 'Following' : 'Follow'} ${name}`}
                onPress={action.press}
            />
            {action.asking ? (
                <FollowOrgPrompt
                    name={name}
                    onTurnOn={action.turnOn}
                    onDismiss={action.dismiss}
                />
            ) : null}
            <UnfollowDialog
                name={name}
                open={action.confirming}
                onOpenChange={action.setConfirming}
                onConfirm={action.confirmUnfollow}
            />
        </View>
    );
}
