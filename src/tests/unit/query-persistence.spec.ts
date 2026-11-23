import type { QueryClient } from '@tanstack/react-query';
import {
    persistQueryClientRestore,
    persistQueryClientSave,
    persistQueryClientSubscribe,
} from '@tanstack/react-query-persist-client';

import {
    QUERY_CACHE_STORAGE_KEY,
    queryPersistOptions,
    saveQueryCacheNow,
} from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { makeQueryClient } from '@/shared/utils/query-client';

const { persister } = queryPersistOptions;

// Cached queries hold a 7-day garbage-collection timer that would keep Jest
// from exiting.
const clients: QueryClient[] = [];
function newClient() {
    const client = makeQueryClient();
    clients.push(client);
    return client;
}
afterEach(() => {
    for (const client of clients.splice(0)) {
        client.clear();
    }
});

async function saveAndRestore(
    from: QueryClient,
    restoreOptions: Partial<typeof queryPersistOptions> = {},
) {
    await persistQueryClientSave({ queryClient: from, ...queryPersistOptions });
    const to = newClient();
    await persistQueryClientRestore({
        queryClient: to,
        ...queryPersistOptions,
        ...restoreOptions,
    });
    return to;
}

describe('saved query cache', () => {
    it('restores what succeeded into a fresh client', async () => {
        const a = newClient();
        a.setQueryData(['event', 1], { name: 'Fight night' });

        const b = await saveAndRestore(a);

        expect(b.getQueryData(['event', 1])).toEqual({ name: 'Fight night' });
    });

    it('leaves out queries that opted out and queries that failed', async () => {
        const a = newClient();
        a.setQueryData(['kept'], 'yes');
        await a.prefetchQuery({
            queryKey: ['search'],
            queryFn: () => 'results',
            meta: { persist: false },
        });
        await a.prefetchQuery({
            queryKey: ['broken'],
            queryFn: () => Promise.reject(new Error('boom')),
            retry: false,
        });

        const b = await saveAndRestore(a);

        expect(b.getQueryData(['kept'])).toBe('yes');
        expect(b.getQueryData(['search'])).toBeUndefined();
        expect(b.getQueryState(['broken'])).toBeUndefined();
    });

    it('restores nothing saved by another app version', async () => {
        const a = newClient();
        a.setQueryData(['event', 1], 'old');

        const b = await saveAndRestore(a, { buster: 'other-version-1' });

        expect(b.getQueryData(['event', 1])).toBeUndefined();
    });

    it('saveQueryCacheNow writes at once and a late throttled write cannot undo it', async () => {
        const client = newClient();
        const stop = persistQueryClientSubscribe({
            queryClient: client,
            ...queryPersistOptions,
        });
        client.setQueryData(['private-prediction'], 'secret pick');
        client.setQueryData(['public-event'], 'event');

        client.removeQueries({ queryKey: ['private-prediction'] });
        await saveQueryCacheNow(client);

        const stored = () => queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY);
        expect(await stored()).not.toContain('private-prediction');
        expect(await stored()).toContain('public-event');

        await new Promise(resolve => setTimeout(resolve, 1500));
        stop();

        expect(await stored()).not.toContain('private-prediction');
        expect(await stored()).toContain('public-event');
        expect(await persister.restoreClient()).toBeDefined();
    });
});
