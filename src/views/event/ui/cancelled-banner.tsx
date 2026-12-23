import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { Banner } from '@/shared/ui/banner';

import { RefundLink } from './refund-link';

export function CancelledBanner({ event }: { event: EventDetailsResponse }) {
    return (
        <View className="px-4 pt-4.5">
            <Banner
                variant="error"
                title="This Event Was Cancelled"
                message={`${event.organization.name} announced the cancellation. Predictions are closed and reminders were turned off.`}
                action={<RefundLink ticketingURI={event.ticketingURI} />}
            />
        </View>
    );
}
