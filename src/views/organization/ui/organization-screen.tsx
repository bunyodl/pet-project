import { RefreshControl, ScrollView } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { OrganizationDetailsCard } from '@/widgets/organization-details-card';
import { OrganizationHeader } from '@/widgets/organization-header';
import { OrganizationNextEvent } from '@/widgets/organization-next-event';
import { OrganizationPastEvents } from '@/widgets/organization-past-events';

import { useRecordRecentView } from '@/features/recently-viewed';

import {
    buildOrganizationAboutText,
    type OrganizationDetailsResponse,
    type OrganizationEventResponse,
} from '@/entities/organization';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { getStats } from '../lib/get-stats';
import { useOrganizationRoster } from '../model/hooks/use-organization-roster';
import { OrganizationAbout } from './organization-about';
import { OrganizationChampions } from './organization-champions';
import { OrganizationRoster } from './organization-roster';
import { OrganizationStats } from './organization-stats';

interface OrganizationScreenProps {
    slug: string;
    details: OrganizationDetailsResponse;
    scheduled: OrganizationEventResponse[];
    upcomingCount: number | undefined;
    pastCount: number | undefined;
    refetchers: Array<() => Promise<unknown>>;
}

export function OrganizationScreen({
    slug,
    details,
    scheduled,
    upcomingCount,
    pastCount,
    refetchers,
}: OrganizationScreenProps) {
    const { guard, sheetProps } = useAuthGate();
    const { refreshing, onRefresh } = usePullToRefresh(...refetchers);
    const roster = useOrganizationRoster(slug).data;
    useRecordRecentView({
        kind: 'organization',
        slug: details.slug,
        name: details.fullName,
    });
    const eventsCount =
        upcomingCount === undefined || pastCount === undefined
            ? undefined
            : upcomingCount + pastCount;

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <OrganizationHeader details={details} guard={guard} />
                <OrganizationAbout
                    text={buildOrganizationAboutText({
                        ...details,
                        upcomingEventsCount: upcomingCount,
                        pastEventsCount: pastCount,
                    })}
                />
                <OrganizationStats
                    stats={getStats({
                        eventsCount,
                        roster,
                        foundedOn: details.foundedOn,
                    })}
                />
                <OrganizationNextEvent scheduled={scheduled} />
                {roster ? (
                    <>
                        <OrganizationChampions champions={roster.champions} />
                        <OrganizationRoster
                            roster={roster.roster}
                            fightersCount={roster.fightersCount}
                        />
                    </>
                ) : null}
                <OrganizationPastEvents slug={slug} />
                <OrganizationDetailsCard details={details} />
            </ScrollView>
            <AuthGateSheet {...sheetProps} />
        </ScreenEnter>
    );
}
