import { FlashList } from '@shopify/flash-list';
import { RefreshControl, View } from 'react-native';

import type { FollowGuard } from '@/features/follow';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { Text } from '@/shared/ui/text';

import { useExploreOrganizations } from '../model/hooks/use-explore-organizations';
import { ExploreOrganizationRow } from './explore-organization-row';
import { ExploreOrganizationsEmpty } from './explore-organizations-empty';
import { ExploreOrganizationsFooter } from './explore-organizations-footer';
import { ExploreOrganizationsSkeleton } from './explore-organizations-skeleton';

export function ExploreOrganizationsList({ guard }: { guard: FollowGuard }) {
    const organizations = useExploreOrganizations();
    const endReached = useListEndReached(organizations);

    return (
        <View className="flex-1">
            {organizations.summary ? (
                <Text className="text-caption text-text-muted px-4 pt-4 pb-1">
                    {organizations.summary}
                </Text>
            ) : null}
            {organizations.isLoading ? (
                <ExploreOrganizationsSkeleton />
            ) : (
                <FlashList
                    data={organizations.items}
                    keyExtractor={item => item.slug}
                    renderItem={({ item }) => (
                        <View className="px-4 pt-2.5">
                            <ExploreOrganizationRow
                                organization={item}
                                guard={guard}
                            />
                        </View>
                    )}
                    ListEmptyComponent={
                        <ExploreOrganizationsEmpty
                            errorMessage={organizations.errorMessage}
                            onRetry={organizations.refetch}
                        />
                    }
                    ListFooterComponent={
                        <ExploreOrganizationsFooter
                            loading={organizations.isFetchingNextPage}
                        />
                    }
                    {...endReached}
                    refreshControl={
                        <RefreshControl
                            refreshing={organizations.refreshing}
                            onRefresh={organizations.onRefresh}
                            tintColorClassName="accent-primary"
                            colorsClassName="accent-primary"
                        />
                    }
                />
            )}
        </View>
    );
}
