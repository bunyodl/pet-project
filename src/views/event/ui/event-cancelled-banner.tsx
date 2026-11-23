import { ExternalLink } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Banner } from '@/shared/ui/banner';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function EventCancelledBanner({
    event,
}: {
    event: EventDetailsResponse;
}) {
    const ticketingURI = event.ticketingURI;
    const refundable = getOpenableUrl(ticketingURI) !== null;

    return (
        <View className="px-4 pt-4.5">
            <Banner
                variant="error"
                title="This Event Was Cancelled"
                message={`${event.organization.name} announced the cancellation. Predictions are closed and reminders were turned off.`}
                className="gap-2 p-4"
                action={
                    refundable ? (
                        <Pressable
                            role="link"
                            onPress={() => void openLink(ticketingURI)}
                            className="min-h-10 flex-row items-center gap-1.5 active:opacity-70"
                        >
                            <Text className="text-body-sm text-primary-text font-semibold">
                                Refunds go through the ticket seller
                            </Text>
                            <Icon
                                as={ExternalLink}
                                className="text-primary-text size-3.5"
                            />
                        </Pressable>
                    ) : undefined
                }
            />
        </View>
    );
}
