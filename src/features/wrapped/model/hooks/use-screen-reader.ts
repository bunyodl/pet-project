import { useSyncExternalStore } from 'react';

import { getScreenReaderSnapshot, subscribeScreenReader } from '../screen-reader-store';

export function useScreenReader(): boolean {
    return useSyncExternalStore(
        subscribeScreenReader,
        getScreenReaderSnapshot,
        getScreenReaderSnapshot,
    );
}
