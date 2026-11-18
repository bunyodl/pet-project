import * as SecureStore from 'expo-secure-store';

const STORE_KEY = 'greyball.session-cookie';

// undefined = not read yet. Updated at call time, before the slower secure
// store write, so the latest call always wins.
let current: string | null | undefined;
let queue: Promise<unknown> = Promise.resolve();
// Counts ended sessions. A response read it before its request left; if the
// session ended while it was in flight, its cookie is stale and is dropped.
let epoch = 0;
const listeners = new Set<() => void>();

// Secure-store reads, writes and deletes run one after another in call
// order: a late response cannot bring back a cookie a newer call removed.
function enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = queue.then(task);
    queue = run.catch(() => undefined);
    return run;
}

// A failing read counts as "no session": the user signs in again.
async function readStored(): Promise<string | null> {
    try {
        return await SecureStore.getItemAsync(STORE_KEY);
    } catch {
        return null;
    }
}

export function getSessionCookie(): Promise<string | null> {
    if (current !== undefined) return Promise.resolve(current);
    return enqueue(async () => {
        // A set or end that ran meanwhile already filled `current`.
        if (current === undefined) current = await readStored();
        return current ?? null;
    });
}

export function getSessionEpoch(): number {
    return epoch;
}

/** With `sinceEpoch`, does nothing when the session ended after that. */
export function setSessionCookie(
    cookie: string,
    options?: { sinceEpoch?: number },
): Promise<void> {
    if (options?.sinceEpoch !== undefined && options.sinceEpoch !== epoch) {
        return Promise.resolve();
    }
    current = cookie;
    return enqueue(() => SecureStore.setItemAsync(STORE_KEY, cookie));
}

/** Removes the cookie, then tells listeners; nobody when none was stored. */
export function endSession(): Promise<void> {
    const previous = current;
    current = null;
    epoch += 1;
    return enqueue(async () => {
        const hadCookie =
            previous === undefined
                ? (await readStored()) !== null
                : previous !== null;
        try {
            await SecureStore.deleteItemAsync(STORE_KEY);
        } finally {
            if (hadCookie) {
                for (const listener of listeners) listener();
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
