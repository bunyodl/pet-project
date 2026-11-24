import { Clock } from 'lucide-react-native';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { EmptyState } from '@/shared/ui/empty-state';

import { getFinishedSections } from '../lib/get-finished-sections';
import { useEventPicks } from '../model/hooks/use-event-picks';
import { PicksErrorBanner } from './picks-error-banner';
import { ResultsSection } from './results-section';

export function EventResultsTab({ event }: { event: EventDetailsResponse }) {
    const { data, isError, refetch } = useEventPicks(event.slug);
    const sections = getFinishedSections(event.fightCards);

    if (sections.length === 0) {
        return (
            <EmptyState
                icon={Clock}
                title="Results Come In Live"
                message="Each bout result appears here as soon as it's official on fight night."
                className="px-8 pt-14"
            />
        );
    }

    return (
        <View className="px-4 pb-10">
            {isError ? (
                <PicksErrorBanner onRetry={() => void refetch()} />
            ) : null}
            {sections.map(section => (
                <ResultsSection
                    key={section.cardType}
                    section={section}
                    predictions={data?.predictions}
                />
            ))}
        </View>
    );
}
