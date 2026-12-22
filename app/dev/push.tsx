import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
    expoNotificationsPort,
    resolveNotificationPath,
} from '@/features/push-notifications';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';

const TEST_DELAY_SECONDS = 5;
const EVENT_SLUG = 'ufc-fight-night-whittaker-vs-chimaev-59719';

const SAMPLE_URLS = [
    `/events/${EVENT_SLUG}`,
    '/fighters/robert-whittaker-97289',
    `/recap/${EVENT_SLUG}`,
    '/leaderboard',
    '/me/achievements',
    'https://evil.example/events-hub',
];

type Row = { label: string; value: string };

export default function DevPush() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { enabled, source } = useFeature('pushNotifications');
    const [url, setUrl] = useState(SAMPLE_URLS[0] ?? '/');
    const [rows, setRows] = useState<Row[]>([]);

    const check = async () => {
        const permission = await expoNotificationsPort.getPermission();
        const token = await expoNotificationsPort.getDevicePushToken();
        setRows([
            { label: 'Permission', value: permission },
            {
                label: 'Token',
                value: token.ok
                    ? `${token.kind}: ${token.token}`
                    : token.reason,
            },
        ]);
    };

    const schedule = async () => {
        try {
            const id = await expoNotificationsPort.scheduleLocal({
                title: 'Greyball test',
                body: `Tap to open ${url}`,
                data: { url },
                seconds: TEST_DELAY_SECONDS,
            });
            setRows([{ label: 'Scheduled', value: id }]);
        } catch (error) {
            setRows([{ label: 'Schedule failed', value: String(error) }]);
        }
    };

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
                gap: 8,
            }}
        >
            <Text className="text-foreground text-2xl font-bold">Push</Text>
            <Text className="text-muted-foreground text-sm">
                {`Flag pushNotifications: ${source}${enabled ? '' : ' (no listeners)'}`}
            </Text>
            <Pressable
                role="button"
                className="border-border bg-card rounded-lg border px-4 py-3 active:opacity-70"
                onPress={() => void check()}
            >
                <Text className="text-foreground text-base font-semibold">
                    Check permission and token
                </Text>
            </Pressable>
            <Pressable
                role="link"
                className="border-border bg-card rounded-lg border px-4 py-3 active:opacity-70"
                onPress={() => router.push(routes.settings.notifications)}
            >
                <Text className="text-foreground text-base font-semibold">
                    Allow in Settings (Push Notifications switch)
                </Text>
            </Pressable>
            {rows.map(row => (
                <Text key={row.label} className="text-foreground text-sm">
                    {`${row.label}: ${row.value}`}
                </Text>
            ))}
            <Text className="text-foreground mt-2 text-base font-semibold">
                data.url
            </Text>
            {SAMPLE_URLS.map(sample => (
                <Pressable
                    key={sample}
                    role="radio"
                    aria-checked={sample === url}
                    className="border-border bg-card rounded-lg border px-4 py-3 active:opacity-70"
                    onPress={() => setUrl(sample)}
                >
                    <Text className="text-foreground text-sm font-semibold">
                        {`${sample === url ? '● ' : '○ '}${sample}`}
                    </Text>
                    <Text className="text-muted-foreground text-sm">
                        {`→ ${resolveNotificationPath({ url: sample }) ?? `${routes.home} (not an in-app route)`}`}
                    </Text>
                </Pressable>
            ))}
            <Pressable
                role="button"
                className="bg-primary rounded-lg px-4 py-3 active:opacity-70"
                onPress={() => void schedule()}
            >
                <Text className="text-primary-foreground text-base font-semibold">
                    {`Schedule local test notification in ${TEST_DELAY_SECONDS} seconds`}
                </Text>
            </Pressable>
        </ScrollView>
    );
}
