import ExternalLink from 'lucide-react-native/icons/external-link';
import { Pressable } from 'react-native';

import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function RefundLink({ ticketingURI }: { ticketingURI: string | null | undefined }) {
    if (getOpenableUrl(ticketingURI) === null) {
        return null;
    }

    return (
        <Pressable
            role="link"
            hitSlop={2}
            onPress={() => void openLink(ticketingURI)}
            className="min-h-10 flex-row items-center gap-1.5 active:opacity-70"
        >
            <Text className="text-body-sm text-primary-text font-semibold">
                Refunds go through the ticket seller
            </Text>
            <Icon as={ExternalLink} className="text-primary-text size-3.5" />
        </Pressable>
    );
}
