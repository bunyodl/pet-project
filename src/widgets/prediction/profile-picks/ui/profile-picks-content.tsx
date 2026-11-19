// Milestone 3 seam: GM-308 renders the picks list here; keep the props.
import type { ReactNode } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import type { UserPicksStatus } from '@/entities/prediction';

interface ProfilePicksContentProps {
    activeTab: UserPicksStatus;
    header: ReactNode;
    refreshing: boolean;
    onRefresh: () => void;
}

export function ProfilePicksContent({
    header,
    refreshing,
    onRefresh,
}: ProfilePicksContentProps) {
    return (
        <ScrollView
            className="bg-background"
            contentContainerClassName="px-6 py-6"
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            {header}
        </ScrollView>
    );
}
