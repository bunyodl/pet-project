import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FollowButton } from '@/shared/ui/follow-button';
import { FollowOrgPrompt } from '@/shared/ui/follow-org-prompt';
import { Text } from '@/shared/ui/text';

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Caption({ text }: { text: string }) {
    return <Text className="text-caption text-text-muted">{text}</Text>;
}

function Row({ children }: { children: ReactNode }) {
    return (
        <View className="flex-row flex-wrap items-center gap-3">
            {children}
        </View>
    );
}

function noop() {}

function ProfileStates() {
    return (
        <Section title="Profile size (48, Greyball corner)">
            <Caption text="not following, following, following and queued" />
            <FollowButton size="profile" following={false} onPress={noop} />
            <FollowButton size="profile" following onPress={noop} />
            <FollowButton size="profile" following queued onPress={noop} />
        </Section>
    );
}

function ListStates() {
    return (
        <Section title="List size (36 pill)">
            <Caption text="not following, following, following and queued" />
            <Row>
                <FollowButton size="list" following={false} onPress={noop} />
                <FollowButton size="list" following onPress={noop} />
                <FollowButton size="list" following queued onPress={noop} />
            </Row>
        </Section>
    );
}

function Interactive() {
    const [following, setFollowing] = useState(false);
    const [asking, setAsking] = useState(false);

    const toggle = () => {
        setAsking(!following);
        setFollowing(!following);
    };

    return (
        <Section title="Tap to follow">
            <Caption text="the control shows the change; organisations ask once" />
            <FollowButton
                size="profile"
                following={following}
                onPress={toggle}
                label="Follow Gut Check"
            />
            {asking ? (
                <FollowOrgPrompt
                    name="Gut Check"
                    onTurnOn={() => setAsking(false)}
                    onDismiss={() => setAsking(false)}
                />
            ) : null}
            <FollowButton
                size="list"
                following={following}
                onPress={toggle}
                label="Follow Gut Check"
                className="self-start"
            />
        </Section>
    );
}

function Prompt() {
    return (
        <Section title="Organisation prompt">
            <FollowOrgPrompt
                name="Gut Check"
                onTurnOn={noop}
                onDismiss={noop}
            />
        </Section>
    );
}

export default function KitFollow() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 32,
            }}
        >
            <Text className="text-page-title font-semibold">Follow</Text>
            <ProfileStates />
            <ListStates />
            <Interactive />
            <Prompt />
        </ScrollView>
    );
}
