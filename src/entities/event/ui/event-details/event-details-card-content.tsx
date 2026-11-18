import { Link } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Card } from '@/shared/ui/card';
import { SuggestEditDialog } from '@/shared/ui/suggest-edit-dialog';
import { TypographySmall } from '@/shared/ui/typography';
import { cn } from '@/shared/utils/cn';

import type { EventDetailsResponse } from '../../types/event-details-response.type';

interface EventDetailsCardContentProps {
    eventDetails: EventDetailsResponse;
}

interface RowData {
    label: string;
    value: ReactNode;
}

function EventDetailsRow({
    label,
    value,
    isLast = false,
}: RowData & { isLast?: boolean }) {
    if (!value) return null;

    return (
        <View
            className={cn(
                'min-h-[34px] w-full flex-row items-center justify-between gap-1 pb-2',
                !isLast && 'border-line-2 border-b',
            )}
        >
            <TypographySmall className="shrink-0 font-medium">
                {label}
            </TypographySmall>
            <TypographySmall className="min-w-0 shrink text-right font-semibold">
                {value}
            </TypographySmall>
        </View>
    );
}

export function EventDetailsCardContent({
    eventDetails,
}: EventDetailsCardContentProps) {
    const numberOfBouts = eventDetails.fightCards.reduce(
        (total, card) => total + card.fights.length,
        0,
    );

    const { organization } = eventDetails;
    const promotionValue = organization.slug ? (
        <Link href={`/organizations/${organization.slug}`}>
            {organization.name}
        </Link>
    ) : (
        organization.name
    );

    const rows: RowData[] = [
        { label: 'Promotion', value: promotionValue },
        { label: 'Venue', value: eventDetails.venue },
        { label: 'Location', value: eventDetails.location },
        { label: 'Number of bouts', value: numberOfBouts },
    ];

    // Web drops only empty values here; a 0 bout count still counts as the
    // last row and then renders nothing, so "Location" keeps its border.
    const visibleRows = rows.filter(
        row => row.value != null && row.value !== '',
    );

    // Web `border-none` is a border style; React Native has no `none` style,
    // so the kit card's 1 px border is removed by width instead.
    return (
        <Card className="bg-surface-2 relative w-full gap-3 border-0 px-3 py-4 shadow-none">
            <View className="absolute -top-3 right-4">
                <SuggestEditDialog
                    entityType="events"
                    entityId={eventDetails.id}
                    entityName={eventDetails.fullName}
                    triggerAriaLabel="Suggest an edit for this event"
                />
            </View>
            <View className="flex-col gap-2">
                {visibleRows.map((row, index) => (
                    <EventDetailsRow
                        key={row.label}
                        label={row.label}
                        value={row.value}
                        isLast={index === visibleRows.length - 1}
                    />
                ))}
            </View>
        </Card>
    );
}
