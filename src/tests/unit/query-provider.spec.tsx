import {
    onlineManager,
    timeoutManager,
    useMutation,
    useQuery,
} from '@tanstack/react-query';
import {
    act,
    cleanup,
    render,
    screen,
    waitFor,
} from '@testing-library/react-native';
import { Text } from 'react-native';

import { QueryProvider } from '@/app-shell/providers/query-provider';

import { saveQueryCacheNow } from '@/shared/lib/offline/query-persistence';
import { getQueryClient, makeQueryClient } from '@/shared/utils/query-client';

function SavedEvent({ queryFn }: { queryFn: () => Promise<string> }) {
    const { data, fetchStatus } = useQuery({
        queryKey: ['saved-event'],
        queryFn,
    });
    return (
        <Text>
            {data ?? 'none'} / {fetchStatus}
        </Text>
    );
}

function Submit({ mutationFn }: { mutationFn: () => Promise<void> }) {
    const { mutate, status } = useMutation({ mutationFn });
    return (
        <>
            <Text onPress={() => mutate()}>submit</Text>
            <Text>status: {status}</Text>
        </>
    );
}

// Cache timers (7-day query collection, 5-minute mutation collection) would
// keep Jest from exiting; unref'd timers do not.
timeoutManager.setTimeoutProvider({
    setTimeout: (callback, delay) => setTimeout(callback, delay).unref(),
    clearTimeout: id => clearTimeout(id),
    setInterval: (callback, delay) => setInterval(callback, delay).unref(),
    clearInterval: id => clearInterval(id),
});

afterEach(async () => {
    await cleanup();
    getQueryClient().clear();
});

describe('QueryProvider offline behaviour', () => {
    it('shows saved data offline and refetches once on reconnect', async () => {
        const saved = makeQueryClient();
        saved.setQueryData(['saved-event'], 'saved copy', {
            updatedAt: Date.now() - 10 * 60_000,
        });
        await saveQueryCacheNow(saved);
        onlineManager.setOnline(false);
        const queryFn = jest.fn().mockResolvedValue('fresh copy');

        await render(
            <QueryProvider>
                <SavedEvent queryFn={queryFn} />
            </QueryProvider>,
        );

        expect(
            await screen.findByText('saved copy / paused'),
        ).toBeOnTheScreen();
        expect(queryFn).not.toHaveBeenCalled();

        await act(async () => onlineManager.setOnline(true));

        expect(await screen.findByText('fresh copy / idle')).toBeOnTheScreen();
        expect(queryFn).toHaveBeenCalledTimes(1);
    });

    it('does not queue a mutation started offline', async () => {
        onlineManager.setOnline(false);
        const mutationFn = jest.fn().mockRejectedValue(new Error('no network'));

        await render(
            <QueryProvider>
                <Submit mutationFn={mutationFn} />
            </QueryProvider>,
        );
        await act(async () => screen.getByText('submit').props.onPress());

        expect(mutationFn).toHaveBeenCalledTimes(1);
        await waitFor(() =>
            expect(screen.getByText('status: error')).toBeOnTheScreen(),
        );

        await act(async () => onlineManager.setOnline(true));

        expect(mutationFn).toHaveBeenCalledTimes(1);
    });
});
