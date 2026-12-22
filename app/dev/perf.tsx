import { useIsFetching, useQuery, useQueryClient } from '@tanstack/react-query';
import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QUERY_CACHE_STORAGE_KEY } from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import {
    DEV_QUERY_ROOT,
    readStartupMarks,
} from '@/shared/lib/perf/startup-marks';

const MARK_LABELS = {
    jsStart: 'JS start (root layout evaluated)',
    providersMounted: 'Providers mounted (first render)',
    fontsReady: 'Fonts ready',
    firstRouteRendered: 'First route rendered',
    firstDataPainted: 'First data painted (first query success)',
};

function jsEngine(): string {
    if ('HermesInternal' in globalThis) return 'Hermes';
    return typeof document === 'undefined' ? 'JSC' : 'Browser';
}

export default function DevPerf() {
    const insets = useSafeAreaInsets();
    const queryClient = useQueryClient();
    const fetching = useIsFetching();
    const savedCopy = useQuery({
        queryKey: [DEV_QUERY_ROOT, 'perf', 'saved-copy'],
        queryFn: async () =>
            (await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY))
                ?.length ?? 0,
        meta: { persist: false },
    });
    const rows = [
        ...readStartupMarks().map(({ name, at }) => ({
            label: MARK_LABELS[name],
            value: at === null ? 'not recorded' : `${at.toFixed(0)} ms`,
        })),
        {
            label: 'Saved copy',
            value:
                savedCopy.data === undefined
                    ? 'reading'
                    : `${savedCopy.data.toLocaleString()} characters`,
        },
        {
            label: 'Queries in cache',
            value: String(queryClient.getQueryCache().getAll().length),
        },
        { label: 'Fetching now', value: String(fetching) },
        { label: 'JS engine', value: jsEngine() },
        { label: 'Development bundle', value: __DEV__ ? 'yes' : 'no' },
    ];

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
            }}
        >
            <Text className="text-foreground mb-1 text-2xl font-bold">
                Performance
            </Text>
            <Text className="text-muted-foreground mb-4 text-sm">
                Marks are ms since the time origin (web: navigation start).
            </Text>
            {rows.map(row => (
                <View
                    key={row.label}
                    className="border-border flex-row justify-between border-b py-3"
                >
                    <Text className="text-foreground text-base">
                        {row.label}
                    </Text>
                    <Text className="text-foreground text-base font-semibold">
                        {row.value}
                    </Text>
                </View>
            ))}
        </ScrollView>
    );
}
