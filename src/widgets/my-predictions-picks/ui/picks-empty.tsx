import { useRouter } from 'expo-router';
import { ClipboardList, History, Scale } from 'lucide-react-native';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { SKELETON_ROWS } from '../config/picks-config';
import type { PicksTab } from '../types/pick-row.type';
import { PicksError } from './picks-error';
import { RowSkeleton } from './row-skeleton';

type PicksEmptyProps = {
    tab: PicksTab;
    status: 'loading' | 'error' | 'offline' | 'ready';
    onRetry: () => void;
};

export function PicksEmpty({ tab, status, onRetry }: PicksEmptyProps) {
    const router = useRouter();

    if (status === 'loading') {
        return (
            <View className="px-4">
                {SKELETON_ROWS.map(key => (
                    <RowSkeleton key={key} />
                ))}
            </View>
        );
    }
    if (status === 'error' || status === 'offline') {
        return <PicksError offline={status === 'offline'} onRetry={onRetry} />;
    }
    if (tab === 'active') {
        return (
            <EmptyState
                icon={ClipboardList}
                title="No Active Picks"
                message="Pick a bout on any upcoming card."
            >
                <Button onPress={() => router.push(routes.eventsHub)}>
                    Browse Events
                </Button>
            </EmptyState>
        );
    }
    return tab === 'past' ? (
        <EmptyState
            icon={History}
            title="No Results Yet"
            message="Your settled picks show up here after each fight."
        />
    ) : (
        <EmptyState
            icon={Scale}
            title="No Scorecards Yet"
            message="Score a fight round by round to see your cards here."
        />
    );
}
