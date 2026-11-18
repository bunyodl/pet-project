import { onlineManager } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';
import { toast } from 'sonner-native';

export const OFFLINE_ACTION_MESSAGE =
    "You're offline. Connect to the internet and try again.";

const subscribe = (onChange: () => void) => onlineManager.subscribe(onChange);
const getSnapshot = () => onlineManager.isOnline();
const getServerSnapshot = () => true;

export function useIsOnline(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function requireOnline(): boolean {
    if (onlineManager.isOnline()) {
        return true;
    }
    toast.error(OFFLINE_ACTION_MESSAGE);
    return false;
}

export function useOnlineAction<TArgs extends unknown[]>(
    action: (...args: TArgs) => void,
): (...args: TArgs) => void {
    return (...args) => {
        if (requireOnline()) {
            action(...args);
        }
    };
}
