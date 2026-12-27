import { type ComponentRef, type ReactNode, useRef } from 'react';
import { View } from 'react-native';

import type { FollowKind } from '@/shared/api/mock/follow/follow';
import { useFeature } from '@/shared/hooks/use-feature';
import { cn } from '@/shared/lib/class-names/cn';
import { FollowButton, type FollowButtonProps } from '@/shared/ui/follow-button';
import { FollowOrgPrompt, type FollowOrgPromptProps } from '@/shared/ui/follow-org-prompt';

import { type FollowGuard, useFollowAction } from '../model/hooks/use-follow-action';
import { UnfollowDialog } from './unfollow-dialog';

interface FollowActionProps {
    kind: FollowKind;
    slug: string;
    name: string;
    meta: string;
    avatarUri: string | null;
    size: 'profile' | 'list';
    guard: FollowGuard;
    buttonVariant?: FollowButtonProps['variant'];
    promptVariant?: FollowOrgPromptProps['variant'];
    beside?: ReactNode;
    className?: string;
}

export function FollowAction({
    kind,
    slug,
    name,
    meta,
    avatarUri,
    size,
    guard,
    buttonVariant,
    promptVariant,
    beside,
    className,
}: FollowActionProps) {
    const { enabled } = useFeature('follow');
    const openerRef = useRef<ComponentRef<typeof View>>(null);
    const action = useFollowAction({ kind, slug, name, meta, avatarUri }, size, (intent, run) =>
        guard(intent, run, openerRef),
    );

    if (!enabled && !beside) {
        return null;
    }

    const button = (
        <FollowButton
            ref={openerRef}
            size={size}
            variant={buttonVariant}
            following={action.following}
            queued={action.queued}
            label={`${action.following ? 'Following' : 'Follow'} ${name}`}
            onPress={action.press}
        />
    );

    return (
        <View className={cn('gap-3', className)}>
            {beside ? (
                <View className="flex-row gap-2.5">
                    {enabled ? <View className="flex-1">{button}</View> : null}
                    {beside}
                </View>
            ) : (
                button
            )}
            {action.asking ? (
                <FollowOrgPrompt
                    variant={promptVariant}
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
                returnFocusRef={openerRef}
            />
        </View>
    );
}
