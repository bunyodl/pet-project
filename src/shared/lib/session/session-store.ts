import * as SecureStore from 'expo-secure-store';

const STORE_KEY = 'greyball.session-cookie';
const THIS_DEVICE_ONLY: SecureStore.SecureStoreOptions = {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};

let current: string | null | undefined;
let queue: Promise<unknown> = Promise.resolve();
let epoch = 0;
const listeners = new Set<() => void>();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = queue.then(task);
    queue = run.catch(() => undefined);
    return run;
}

async function readStored(): Promise<string | null | undefined> {
    try {
        return await SecureStore.getItemAsync(STORE_KEY, THIS_DEVICE_ONLY);
    } catch {
        return undefined;
    }
}

async function moveToThisDeviceOnly(cookie: string): Promise<void> {
    await SecureStore.setItemAsync(STORE_KEY, cookie, THIS_DEVICE_ONLY).catch(() => undefined);
}

export function getSessionCookie(): Promise<string | null> {
    if (current !== undefined) {
        return Promise.resolve(current);
    }
    return enqueue(async () => {
        const stored = current === undefined ? await readStored() : undefined;
        if (current === undefined && stored !== undefined) {
            current = stored;
            if (stored !== null) {
                await moveToThisDeviceOnly(stored);
            }
        }
        return current ?? null;
    });
}

export function getSessionEpoch(): number {
    return epoch;
}

export function setSessionCookie(cookie: string, options?: { sinceEpoch?: number }): Promise<void> {
    if (options?.sinceEpoch !== undefined && options.sinceEpoch !== epoch) {
        return Promise.resolve();
    }
    current = cookie;
    return enqueue(() => SecureStore.setItemAsync(STORE_KEY, cookie, THIS_DEVICE_ONLY));
}

export function endSession(): Promise<void> {
    const previous = current;
    current = null;
    epoch += 1;
    return enqueue(async () => {
        const hadCookie =
            previous === undefined ? ((await readStored()) ?? null) !== null : previous !== null;
        try {
            await SecureStore.deleteItemAsync(STORE_KEY, THIS_DEVICE_ONLY);
        } finally {
            if (hadCookie) {
                for (const listener of listeners) {
                    listener();
                }
            }
        }
    });
}

export function onSessionEnded(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
