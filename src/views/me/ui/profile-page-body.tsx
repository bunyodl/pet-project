import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView } from 'react-native';

import { ProfileOverview } from '@/widgets/profile-overview';

import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

export function ProfilePageBody() {
    const queryClient = useQueryClient();
    const { refreshing, onRefresh } = usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: userQueryKeys.me() }),
        () =>
            queryClient.refetchQueries({
                queryKey: predictionQueryKeys.profile(),
            }),
    );

    return (
        <ScrollView
            className="bg-background"
            contentContainerClassName="px-6 py-6"
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            <ProfileOverview />
        </ScrollView>
    );
}
