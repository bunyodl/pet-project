import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';

// NetInfo reports null while it does not know yet; that is not offline.
export function isOnlineState(state: {
    isConnected: boolean | null;
    isInternetReachable: boolean | null;
}): boolean {
    return state.isConnected !== false && state.isInternetReachable !== false;
}

let started = false;

export function startOnlineManager(): void {
    if (started) {
        return;
    }
    started = true;
    onlineManager.setEventListener(setOnline =>
        NetInfo.addEventListener(state => setOnline(isOnlineState(state))),
    );
}
