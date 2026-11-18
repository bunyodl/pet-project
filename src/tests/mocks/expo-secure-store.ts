// In-memory stand-in for expo-secure-store. jest-expo only stubs the native
// side with empty functions, so nothing written could be read back.
import type * as SecureStore from 'expo-secure-store';

const actual: typeof SecureStore = jest.requireActual('expo-secure-store');
const store = new Map<string, string>();
let nextReadError: unknown;
let failNextRead = false;

// The real module's check: keys contain only alphanumerics, ".", "-", "_".
function ensureValidKey(key: string): void {
    if (typeof key !== 'string' || !/^[\w.-]+$/.test(key)) {
        throw new Error(
            'Invalid key provided to SecureStore. Keys must not be empty ' +
                'and contain only alphanumeric characters, ".", "-", and "_".',
        );
    }
}

function ensureValidValue(value: string): void {
    if (typeof value !== 'string') {
        throw new Error(
            'Invalid value provided to SecureStore. Values must be strings; ' +
                'consider JSON-encoding your values if they are serializable.',
        );
    }
}

function read(key: string): string | null {
    ensureValidKey(key);
    if (failNextRead) {
        failNextRead = false;
        throw nextReadError;
    }
    return store.get(key) ?? null;
}

function write(key: string, value: string): void {
    ensureValidKey(key);
    ensureValidValue(value);
    store.set(key, value);
}

export const {
    AFTER_FIRST_UNLOCK,
    AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
    ALWAYS,
    ALWAYS_THIS_DEVICE_ONLY,
    WHEN_PASSCODE_SET_THIS_DEVICE_ONLY,
    WHEN_UNLOCKED,
    WHEN_UNLOCKED_THIS_DEVICE_ONLY,
} = actual;

export async function isAvailableAsync(): Promise<boolean> {
    return true;
}

export function canUseBiometricAuthentication(): boolean {
    return false;
}

export async function getItemAsync(key: string): Promise<string | null> {
    return read(key);
}

export async function setItemAsync(key: string, value: string): Promise<void> {
    write(key, value);
}

export async function deleteItemAsync(key: string): Promise<void> {
    ensureValidKey(key);
    store.delete(key);
}

export function getItem(key: string): string | null {
    return read(key);
}

export function setItem(key: string, value: string): void {
    write(key, value);
}

/** Test control: empties the store. Runs after every test. */
export function __reset(): void {
    store.clear();
    failNextRead = false;
    nextReadError = undefined;
}

/** Test control: the next read (sync or async) fails with `error`. */
export function __failNextRead(error: unknown): void {
    failNextRead = true;
    nextReadError = error;
}
