import { useQueryClient } from '@tanstack/react-query';

import {
    ProfilePicksContent,
    ProfilePicksTabNav,
    useProfilePicksTab,
} from '@/widgets/prediction/profile-picks';
import { ProfileOverview } from '@/widgets/profile-overview';

import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/lib/offline/use-pull-to-refresh';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

export function ProfilePageBody() {
    const queryClient = useQueryClient();
    const { activeTab, setActiveTab, picksCounts } = useProfilePicksTab();
    const { refreshing, onRefresh } = usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: userQueryKeys.me() }),
        () =>
            queryClient.refetchQueries({
                queryKey: predictionQueryKeys.profile(),
            }),
    );

    return (
        <ProfilePicksContent
            activeTab={activeTab}
            refreshing={refreshing}
            onRefresh={onRefresh}
            header={
                <ProfileOverview
                    footer={
                        <ProfilePicksTabNav
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                            picksCounts={picksCounts}
                        />
                    }
                />
            }
        />
    );
}
