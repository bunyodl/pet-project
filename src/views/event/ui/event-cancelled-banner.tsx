import { ExternalLink, X } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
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
            <View role="alert" className="bg-loss-bg gap-2 rounded-xl p-4">
                <View className="flex-row items-center gap-2">
                    <Icon
                        as={X}
                        className="text-loss size-4.5"
                        strokeWidth={2.4}
                    />
                    <Text className="text-body-lg text-loss font-bold">
                        This Event Was Cancelled
                    </Text>
                </View>
                <Text className="text-body-sm text-ink leading-normal">
                    {`${event.organization.name} announced the cancellation. Predictions are closed and reminders were turned off.`}
                </Text>
                {refundable ? (
                    <Pressable
                        role="link"
                        onPress={() => void openLink(ticketingURI)}
                        className="min-h-10 flex-row items-center gap-1.5 self-start active:opacity-70"
                    >
                        <Text className="text-body-sm text-primary-text font-semibold">
                            Refunds go through the ticket seller
                        </Text>
                        <Icon
                            as={ExternalLink}
                            className="text-primary-text size-3.5"
                        />
                    </Pressable>
                ) : null}
            </View>
        </View>
    );
}
