import { Bookmark, WifiOff } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { Icon } from '@/shared/ui/icon';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { OfflineEmptyState } from '@/shared/ui/offline-empty-state';
import { QueuedClockBadge } from '@/shared/ui/queued-clock-badge';
import { ServerErrorEmptyState } from '@/shared/ui/server-error-empty-state';
import { showToast } from '@/shared/ui/show-toast';
import { StatusTag } from '@/shared/ui/status-tag';
import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';
import { ToastView } from '@/shared/ui/toast-view';

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Row({ children }: { children: ReactNode }) {
    return (
        <View className="flex-row flex-wrap items-center gap-2">
            {children}
        </View>
    );
}

const noop = () => undefined;

export default function KitFeedback() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 120,
            }}
        >
            <Section title="Toast (inline)">
                <View className="-mx-4 gap-3.5">
                    <ToastView
                        message="Saved to your Profile"
                        action={{ label: 'View', onPress: noop }}
                    />
                    <ToastView message="Reminder set · 30 minutes before" />
                    <ToastView
                        message="Couldn’t follow Stellar Fights."
                        tone="loss"
                        action={{ label: 'Retry', onPress: noop }}
                    />
                </View>
            </Section>
            <Section title="Toast (live, above the tab bar)">
                <Row>
                    <Button
                        onPress={() =>
                            showToast({
                                message: 'Saved to your Profile',
                                action: { label: 'View', onPress: noop },
                            })
                        }
                    >
                        Ink with action
                    </Button>
                    <Button
                        variant="outline"
                        onPress={() =>
                            showToast({
                                message: 'Couldn’t follow Stellar Fights.',
                                tone: 'loss',
                                action: { label: 'Retry', onPress: noop },
                            })
                        }
                    >
                        Loss
                    </Button>
                    <Button
                        variant="outline"
                        onPress={() => toast.success('Profile updated')}
                    >
                        toast.success
                    </Button>
                    <Button
                        variant="outline"
                        onPress={() => toast.error('Something failed')}
                    >
                        toast.error
                    </Button>
                </Row>
            </Section>
            <Section title="Banner">
                <View className="-mx-4 gap-3.5">
                    <Banner
                        variant="offline"
                        message="You’re offline · showing saved pages"
                    />
                </View>
                <Banner
                    variant="error"
                    message="That email and password don’t match. Try again or reset your password."
                />
                <Banner
                    variant="error"
                    title="This Event Was Cancelled"
                    message="Predictions are closed and reminders were turned off."
                />
                <Banner
                    variant="error"
                    title="This Section Failed To Load"
                    message="Check your connection and try again."
                    action={
                        <Button size="sm" variant="outline">
                            Retry
                        </Button>
                    }
                />
                <Banner
                    variant="notice"
                    title="Notifications are off for Greyball"
                    message="We can’t remind you until they’re on."
                    action={
                        <Button size="sm" variant="secondary" shape="pill">
                            Turn On
                        </Button>
                    }
                />
            </Section>
            <Section title="Status tags">
                <Row>
                    <Tag variant="live" label="LIVE" />
                    <StatusTag variant="upcoming" label="Upcoming" />
                    <StatusTag variant="final" label="Final" />
                    <StatusTag variant="cancelled" label="Cancelled" />
                    <StatusTag variant="neutral" label="MMA · 10 Bouts" />
                    <StatusTag variant="live" label="Live" />
                </Row>
            </Section>
            <Section title="Tags">
                <Row>
                    <Tag variant="win" label="W" />
                    <Tag variant="loss" label="L" />
                    <Tag variant="loss" label="CANCELLED" />
                    <Tag variant="gold" label="Underdog · +5 XP" />
                    <Tag variant="gold" label="TITLE" />
                    <Tag variant="blue" label="You" />
                    <Tag variant="blue" label="3 judges" />
                </Row>
            </Section>
            <Section title="Offline states">
                <OfflineDisabledButton label="Predict · needs a connection" />
                <Row>
                    <View className="h-11 items-center justify-center">
                        <View className="rounded-pill bg-background h-11 w-11 items-center justify-center">
                            <Icon
                                as={Bookmark}
                                className="text-primary size-5"
                            />
                            <QueuedClockBadge />
                        </View>
                    </View>
                    <View className="flex-row items-center gap-1.5">
                        <Icon
                            as={WifiOff}
                            className="text-text-muted size-3.5"
                        />
                        <Text className="text-caption text-text-muted">
                            queued until synced
                        </Text>
                    </View>
                </Row>
            </Section>
            <Section title="Empty state">
                <EmptyState
                    icon={Bookmark}
                    title="Results Come In Live"
                    message="Each bout result appears here as soon as it’s official on fight night."
                />
                <OfflineEmptyState onRetry={noop} onOpenSaved={noop} />
                <ServerErrorEmptyState
                    errorCode="GB-5003-7F2A"
                    onRetry={noop}
                    onContactSupport={noop}
                />
            </Section>
        </ScrollView>
    );
}
