import { RefreshControl, ScrollView } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { OrganizationDetailsCard } from '@/widgets/organization-details-card';
import { OrganizationHeader } from '@/widgets/organization-header';
import { OrganizationNextEvent } from '@/widgets/organization-next-event';
import { OrganizationPastEvents } from '@/widgets/organization-past-events';

import { useRecordRecentView } from '@/features/recently-viewed';

import type {
    GetOrganizationEventsResponse,
    OrganizationDetailsResponse,
} from '@/entities/organization';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { getStats } from '../lib/get-stats';
import { OrganizationStats } from './organization-stats';

type OrganizationScreenProps = {
    slug: string;
    details: OrganizationDetailsResponse;
    scheduled: GetOrganizationEventsResponse | undefined;
    eventsCount: number | undefined;
    refetchers: Array<() => Promise<unknown>>;
};

export function OrganizationScreen({
    slug,
    details,
    scheduled,
    eventsCount,
    refetchers,
}: OrganizationScreenProps) {
    const { guard, sheetProps } = useAuthGate();
    const { refreshing, onRefresh } = usePullToRefresh(...refetchers);
    useRecordRecentView({
        kind: 'organization',
        slug: details.slug,
        name: details.fullName,
    });

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                <OrganizationHeader details={details} guard={guard} />
                <OrganizationStats
                    stats={getStats(eventsCount, details.foundedOn)}
                />
                <OrganizationNextEvent scheduled={scheduled?.events ?? []} />
                <OrganizationPastEvents slug={slug} />
                <OrganizationDetailsCard details={details} />
            </ScrollView>
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
