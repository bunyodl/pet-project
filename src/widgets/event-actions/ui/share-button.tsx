import { Share as ShareIcon } from 'lucide-react-native';
import { Share } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { reportError } from '@/shared/lib/error-reporter';
import { IconButton } from '@/shared/ui/icon-button';
import { showToast } from '@/shared/ui/show-toast';

import { getEventShareMessage } from '../lib/get-event-share-message';

export function ShareButton({ event }: { event: EventDetailsResponse }) {
    async function share() {
        try {
            await Share.share({
                message: getEventShareMessage(event.name, event.slug),
            });
        } catch (error) {
            reportError(error);
            showToast({ message: "Couldn't open sharing. Try again.", tone: 'loss' });
        }
    }

    return (
        <IconButton
            variant="dark"
            icon={ShareIcon}
            label="Share event"
            className="size-10"
            hitSlop={2}
            onPress={() => void share()}
        />
    );
}
