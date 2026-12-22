import { onlineManager } from '@tanstack/react-query';
import { Bookmark, Clock, WifiOff } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { OfflineScreen } from '@/widgets/offline-screen';
import { ServerErrorView } from '@/widgets/server-error';

import { useIsFollowing, useToggleFollow } from '@/features/follow';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { FollowButton } from '@/shared/ui/follow-button';
import { IconButton } from '@/shared/ui/icon-button';
import {
    OfflineBanner,
    OfflineUpdatedCaption,
} from '@/shared/ui/offline-banner';
import {
    NEEDS_CONNECTION_MESSAGE,
    OfflineDisabledButton,
} from '@/shared/ui/offline-disabled-button';
import { QueuedClockBadge } from '@/shared/ui/queued-clock-badge';
import { SettingsGroup, SettingsRow } from '@/shared/ui/settings-group';
import { showToast } from '@/shared/ui/show-toast';
import { Text } from '@/shared/ui/text';
import { ToastView } from '@/shared/ui/toast-view';

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
const SAVED_OFFLINE = "Saved · will sync when you're back online";
const BACK_ONLINE = 'Back online · 2 changes synced';
const SAVE_REFUSED = 'Couldn’t save Apex Combat 7. The event was removed.';
const FOLLOW_REFUSED = 'Couldn’t follow Stellar Fights.';
const SERVER_ERROR = Object.assign(new Error('Service Unavailable'), {
    status: 503,
});
const STELLAR = {
    kind: 'organization',
    slug: 'stellar-fights',
    name: 'Stellar Fights',
    meta: 'Regional MMA',
    avatarUri: null,
} as const;

const noop = () => undefined;

function Section({
    title,
    note,
    children,
}: {
    title: string;
    note: string;
    children: ReactNode;
}) {
    return (
        <View className="gap-2.5">
            <View className="gap-0.5">
                <Text role="heading" className="text-body-lg font-bold">
                    {title}
                </Text>
                <Text className="text-caption text-text-muted">{note}</Text>
            </View>
            {children}
        </View>
    );
}

function Card({ children }: { children: ReactNode }) {
    return (
        <View className="border-border bg-background gap-2.5 overflow-hidden rounded-2xl border p-3.5">
            {children}
        </View>
    );
}

function EventHeader({ trailing }: { trailing: ReactNode }) {
    return (
        <View className="flex-row items-center justify-between">
            <View className="gap-0.5">
                <Text className="text-micro text-text-muted font-semibold">
                    SAT, DEC 5 · DALLAS, TX
                </Text>
                <Text className="text-section font-bold">Gut Check 42</Text>
            </View>
            {trailing}
        </View>
    );
}

function Controls() {
    const online = useIsOnline();

    return (
        <View className="flex-row flex-wrap gap-2">
            <Button
                size="sm"
                variant="outline"
                onPress={() => onlineManager.setOnline(!online)}
            >
                {online ? 'Go offline' : 'Go online'}
            </Button>
            <Button
                size="sm"
                variant="outline"
                onPress={() =>
                    showToast({ message: SAVED_OFFLINE, icon: Clock })
                }
            >
                Saved offline toast
            </Button>
            <Button
                size="sm"
                variant="outline"
                onPress={() => showToast({ message: BACK_ONLINE })}
            >
                Back online toast
            </Button>
            <Button
                size="sm"
                variant="outline"
                onPress={() =>
                    showToast({
                        message: SAVE_REFUSED,
                        tone: 'loss',
                        action: { label: 'OK', onPress: noop },
                    })
                }
            >
                Refused save toast
            </Button>
        </View>
    );
}

function RefusedFollow() {
    const toggle = useToggleFollow();
    const { following, queued } = useIsFollowing(STELLAR.kind, STELLAR.slug);

    const refuse = async () => {
        if (!following) return;
        await toggle(STELLAR);
        showToast({
            message: FOLLOW_REFUSED,
            tone: 'loss',
            action: { label: 'Retry', onPress: () => void toggle(STELLAR) },
        });
    };

    return (
        <View className="flex-row items-center justify-between">
            <Text className="text-body font-semibold">{STELLAR.name}</Text>
            <View className="flex-row items-center gap-2">
                <FollowButton
                    size="list"
                    following={following}
                    queued={queued}
                    onPress={() => void toggle(STELLAR)}
                />
                <Button size="sm" variant="outline" onPress={refuse}>
                    Refuse
                </Button>
            </View>
        </View>
    );
}

export default function OfflineCases() {
    const insets = useSafeAreaInsets();
    const [openedAt] = useState(() => Date.now() - TWO_HOURS_MS);

    return (
        <View className="bg-surface-subtle flex-1">
            <OfflineBanner />
            <ScrollView
                contentContainerClassName="gap-7 px-5"
                contentContainerStyle={{
                    paddingTop: insets.top + 24,
                    paddingBottom: insets.bottom + 40,
                }}
            >
                <View className="gap-1.5">
                    <Text role="heading" className="text-page-title font-bold">
                        Offline & Sync
                    </Text>
                    <Text className="text-body-sm text-text-muted">
                        Cases for when the phone loses connection, and what
                        happens when it's back.
                    </Text>
                </View>
                <Controls />
                <Section
                    title="Offline banner"
                    note="Pages you opened before still load. A thin banner says so, and each page shows when it was last updated."
                >
                    <Card>
                        <View className="-mx-3.5 -mt-3.5">
                            <Banner
                                variant="offline"
                                message="You're offline · showing saved pages"
                            />
                        </View>
                        <EventHeader
                            trailing={
                                <IconButton
                                    icon={Bookmark}
                                    label="Save event"
                                />
                            }
                        />
                        <OfflineUpdatedCaption
                            updatedAt={openedAt}
                            className="text-left"
                        />
                    </Card>
                </Section>
                <Section
                    title="Disabled while offline"
                    note="Predictions, round scoring and account changes need the server, so they turn grey and say why."
                >
                    <Card>
                        <View className="border-border gap-2.5 rounded-lg border p-3">
                            <View className="flex-row justify-between">
                                <Text className="text-body-sm font-semibold">
                                    A. Nurlanova
                                </Text>
                                <Text className="text-micro text-text-muted">
                                    Co-Main · 125 lb
                                </Text>
                                <Text className="text-body-sm font-semibold">
                                    R. Castillo
                                </Text>
                            </View>
                            <OfflineDisabledButton label="Predict · needs a connection" />
                        </View>
                        <SettingsGroup title="Security">
                            <SettingsRow label="Change Password" offline />
                            <SettingsRow
                                label="Two-Factor Authentication"
                                offline
                            />
                        </SettingsGroup>
                    </Card>
                    <Text className="text-caption text-text-muted">
                        Tapping any of them shows:
                    </Text>
                    <View className="-mx-4">
                        <ToastView
                            message={NEEDS_CONNECTION_MESSAGE}
                            icon={WifiOff}
                        />
                    </View>
                </Section>
                <Section
                    title="Saved offline, syncs later"
                    note="Saves, follows and reminders work offline. A small clock marks them until they reach the server."
                >
                    <Card>
                        <EventHeader
                            trailing={
                                <View>
                                    <IconButton
                                        icon={Bookmark}
                                        label="Remove from saved, will sync when you are back online"
                                        variant="saved"
                                        pressed
                                        className="border-border border"
                                    />
                                    <QueuedClockBadge />
                                </View>
                            }
                        />
                        <View className="-mx-4">
                            <ToastView message={SAVED_OFFLINE} icon={Clock} />
                        </View>
                        <View className="border-border flex-row items-center justify-between border-t pt-1">
                            <Text className="text-body font-semibold">
                                Stellar Fights
                            </Text>
                            <FollowButton
                                size="list"
                                following
                                queued
                                onPress={noop}
                            />
                        </View>
                    </Card>
                </Section>
                <Section
                    title="Back online"
                    note="When the connection returns, waiting changes are sent and the clocks disappear."
                >
                    <View className="-mx-4">
                        <ToastView message={BACK_ONLINE} />
                    </View>
                </Section>
                <Section
                    title="Sync failed"
                    note="If the server refuses a change made offline, the change is undone and the toast explains why."
                >
                    <View className="-mx-4 gap-2">
                        <ToastView
                            message={SAVE_REFUSED}
                            tone="loss"
                            action={{ label: 'OK', onPress: noop }}
                        />
                        <ToastView
                            message={FOLLOW_REFUSED}
                            tone="loss"
                            action={{ label: 'Retry', onPress: noop }}
                        />
                    </View>
                    <Card>
                        <RefusedFollow />
                    </Card>
                </Section>
                <Section
                    title="Part of a page fails"
                    note="If one section errors but the rest loaded, only that section shows a retry, not the whole screen."
                >
                    <Card>
                        <Text className="text-body-lg font-bold">Results</Text>
                        <Banner
                            variant="error"
                            message="Results didn't load."
                            action={
                                <Button
                                    variant="white"
                                    size="sm"
                                    shape="pill"
                                    onPress={noop}
                                >
                                    Retry
                                </Button>
                            }
                        />
                    </Card>
                </Section>
                <Section
                    title="Server error"
                    note="Our fault: Try Again, Contact Support and a copyable error code."
                >
                    <View className="border-border h-[640px] overflow-hidden rounded-2xl border">
                        <ServerErrorView error={SERVER_ERROR} onRetry={noop} />
                    </View>
                </Section>
                <Section
                    title="Offline, nothing saved"
                    note="Only when the page was never opened on this phone."
                >
                    <View className="border-border h-[640px] overflow-hidden rounded-2xl border">
                        <OfflineScreen onRetry={noop} />
                    </View>
                </Section>
            </ScrollView>
        </View>
    );
}
