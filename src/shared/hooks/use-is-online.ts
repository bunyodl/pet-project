import { onlineManager } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => onlineManager.subscribe(onChange);
const getSnapshot = () => onlineManager.isOnline();
const getServerSnapshot = () => true;

export function useIsOnline(): boolean {
    return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
