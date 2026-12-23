import { onlineManager } from '@tanstack/react-query';

import { showNeedsConnection } from '@/shared/lib/offline/show-needs-connection';
import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';

export const OFFLINE_ACTION_MESSAGE = NEEDS_CONNECTION_MESSAGE;

export function requireOnline(): boolean {
    if (onlineManager.isOnline()) {
        return true;
    }
    showNeedsConnection();
    return false;
}
