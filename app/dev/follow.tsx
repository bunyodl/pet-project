import { onlineManager } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';

import {
    FollowAction,
    type FollowGuard,
    useFollowCounts,
    useFollowing,
    useIsFollowing,
    useToggleFollow,
} from '@/features/follow';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

const FIGHTER = {
    kind: 'fighter',
    slug: 'marco-reyes',
    name: 'Marco Reyes',
    meta: 'Lightweight · Gut Check',
    avatarUri: null,
} as const;

const ORGANIZATION = {
    kind: 'organization',
    slug: 'gut-check',
    name: 'Gut Check',
    meta: 'Regional MMA · Texas',
    avatarUri: null,
} as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Connection() {
    const online = useIsOnline();

    return (
        <Section title="Connection">
            <Button
                variant="outline"
                onPress={() => onlineManager.setOnline(!online)}
            >
                {online ? 'Go offline' : 'Go online'}
            </Button>
        </Section>
    );
}

function Lists() {
    const fighters = useFollowing('fighter');
    const organizations = useFollowing('organization');
    const counts = useFollowCounts();

    return (
        <Section title="Following">
            <Text className="text-caption text-text-muted">
                {`${counts.fighters} fighters, ${counts.organizations} organisations`}
            </Text>
            {[...fighters, ...organizations].map(item => (
                <Text key={item.slug} className="text-body">
                    {`${item.name} · ${item.meta}`}
                </Text>
            ))}
        </Section>
    );
}

function Direct() {
    const toggle = useToggleFollow();
    const { following, queued } = useIsFollowing(
        ORGANIZATION.kind,
        ORGANIZATION.slug,
    );

    return (
        <Section title="Hooks only">
            <Button variant="outline" onPress={() => toggle(ORGANIZATION)}>
                {`Toggle ${ORGANIZATION.name}: ${following ? 'following' : 'not following'}${queued ? ', queued' : ''}`}
            </Button>
        </Section>
    );
}

function Actions({ guard }: { guard: FollowGuard }) {
    return (
        <>
            <Section title="Fighter, profile size">
                <FollowAction {...FIGHTER} size="profile" guard={guard} />
            </Section>
            <Section title="Organisation, profile size">
                <FollowAction {...ORGANIZATION} size="profile" guard={guard} />
            </Section>
            <Section title="Fighter, list size">
                <FollowAction
                    {...FIGHTER}
                    size="list"
                    guard={guard}
                    className="self-start"
                />
            </Section>
        </>
    );
}

export default function FollowDemo() {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const { guard, sheetProps } = useAuthGate();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 32,
            }}
        >
            <Text className="text-page-title font-semibold">Follow data</Text>
            <Button
                onPress={() =>
                    router.replace('/dev/preview-session?to=/dev/follow')
                }
            >
                Sign in as a preview user
            </Button>
            <Connection />
            <Actions guard={guard} />
            <Direct />
            <Lists />
            <AuthGateSheet {...sheetProps} />
        </ScrollView>
    );
}
