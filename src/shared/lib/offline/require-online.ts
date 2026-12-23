import { onlineManager } from '@tanstack/react-query';
import { WifiOff } from 'lucide-react-native';

import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

export const OFFLINE_ACTION_MESSAGE = NEEDS_CONNECTION_MESSAGE;

export function requireOnline(): boolean {
    if (onlineManager.isOnline()) {
        return true;
    }
    showToast({ message: NEEDS_CONNECTION_MESSAGE, icon: WifiOff });
    return false;
}
