import { onlineManager } from '@tanstack/react-query';
import { toast } from 'sonner-native';

export const OFFLINE_ACTION_MESSAGE =
    "You're offline. Connect to the internet and try again.";

export function requireOnline(): boolean {
    if (onlineManager.isOnline()) {
        return true;
    }
    toast.error(OFFLINE_ACTION_MESSAGE);
    return false;
}
