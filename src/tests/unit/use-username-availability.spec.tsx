import { act } from '@testing-library/react-native';

import {
    type UsernameAvailability,
    useUsernameAvailability,
} from '@/features/auth-sign-up/model/hooks/use-username-availability';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const PATH = '/auth/is-username-available';
const AVAILABLE = jsonFixture(
    'user/auth-is-username-available/constructed-available',
);
const TAKEN = jsonFixture('user/auth-is-username-available/constructed-taken');

// The field starts empty, so a name always arrives by typing: the debounced
// value trails it and no request goes out before the pause.
async function type(username: string) {
    const hook = await renderHookWithProviders(
        ({ name }: { name: string }) => useUsernameAvailability(name),
        { initialProps: { name: '' } },
    );
    const status = (): UsernameAvailability => hook.result.current;
    const retype = (name: string) => hook.rerender({ name });
    await retype(username);
    return { ...hook, status, retype };
}

async function wait(ms: number) {
    await act(async () => {
        await jest.advanceTimersByTimeAsync(ms);
    });
}

describe('useUsernameAvailability', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('stays idle and asks nothing for an invalid username', async () => {
        const api = mockApi().on('POST', PATH, AVAILABLE);
        const { status, queryClient } = await type('ab');

        await wait(1000);

        expect(status()).toBe('idle');
        expect(api.calls).toHaveLength(0);
        queryClient.clear();
    });

    it('checks after the typing pause and reports a free name', async () => {
        // No recording of this route: constructed answers.
        const api = mockApi().on('POST', PATH, AVAILABLE);
        const { status, queryClient } = await type('ace_fan');

        expect(status()).toBe('checking');
        await wait(399);
        expect(api.calls).toHaveLength(0);
        await wait(1);
        expect(api.calls).toHaveLength(1);
        expect(api.calls[0]?.body).toEqual({ username: 'ace_fan' });
        await wait(10); // the answer lands
        expect(status()).toBe('available');
        queryClient.clear();
    });

    it('reports a taken name', async () => {
        mockApi().on('POST', PATH, TAKEN);
        const { status, queryClient } = await type('ace_fan');

        await wait(400);
        await wait(10); // the answer lands

        expect(status()).toBe('taken');
        queryClient.clear();
    });

    it('asks once, for the last name typed within the pause', async () => {
        const api = mockApi().on('POST', PATH, AVAILABLE);
        const { status, retype, queryClient } = await type('ace_fan');

        await wait(200);
        await retype('ace_fan2');
        expect(status()).toBe('checking');
        await wait(399);
        expect(api.calls).toHaveLength(0);
        await wait(1);

        expect(api.calls).toHaveLength(1);
        expect(api.calls[0]?.body).toEqual({ username: 'ace_fan2' });
        queryClient.clear();
    });

    it('says nothing when the check fails', async () => {
        mockApi().on('POST', PATH, { status: 500, json: {} });
        const { status, queryClient } = await type('ace_fan');

        await wait(400);
        await wait(10); // the answer lands

        expect(status()).toBe('idle');
        queryClient.clear();
    });
});
