// In-memory stand-in for react-native-mmkv. Version 4.3.2 has its own test
// mode, but its package pulls in untranspiled ESM (nitro-core) that Jest
// cannot load, and it gives every createMMKV() call a fresh store, while on
// a device the same id opens the same storage.
import type { Configuration, MMKV } from 'react-native-mmkv';

type Value = string | number | boolean | ArrayBuffer;
type MockMMKV = Pick<
    MMKV,
    | 'id'
    | 'set'
    | 'getString'
    | 'getNumber'
    | 'getBoolean'
    | 'remove'
    | 'contains'
    | 'getAllKeys'
    | 'clearAll'
>;

const stores = new Map<string, Map<string, Value>>();

function storeFor(id: string): Map<string, Value> {
    let store = stores.get(id);
    if (!store) {
        store = new Map();
        stores.set(id, store);
    }
    return store;
}

function typed<T extends Value>(
    value: Value | undefined,
    type: 'string' | 'number' | 'boolean',
): T | undefined {
    return typeof value === type ? (value as T) : undefined;
}

export function createMMKV(
    configuration: Configuration = { id: 'mmkv.default' },
): MockMMKV {
    const { id } = configuration;
    const store = () => storeFor(id);
    return {
        id,
        set: (key, value) => {
            if (key === '') {
                throw new Error('Cannot set a value for an empty key!');
            }
            store().set(key, value);
        },
        getString: key => typed<string>(store().get(key), 'string'),
        getNumber: key => typed<number>(store().get(key), 'number'),
        getBoolean: key => typed<boolean>(store().get(key), 'boolean'),
        remove: key => store().delete(key),
        contains: key => store().has(key),
        getAllKeys: () => [...store().keys()],
        clearAll: () => store().clear(),
    };
}

/** Test control: empties every store. Runs after every test. */
export function __reset(): void {
    stores.clear();
}
