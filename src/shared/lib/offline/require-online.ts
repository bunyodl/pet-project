import { onlineManager } from '@tanstack/react-query';
import { toast } from 'sonner-native';

import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';

export const OFFLINE_ACTION_MESSAGE = NEEDS_CONNECTION_MESSAGE;

export function requireOnline(): boolean {
    if (onlineManager.isOnline()) {
        return true;
    }
    toast.error(OFFLINE_ACTION_MESSAGE);
    return false;
}
