import { onlineManager } from '@tanstack/react-query';
import { act, waitFor } from '@testing-library/react-native';

import {
    replayQueuedFollows,
    useFollowCounts,
    useFollowing,
    useIsFollowing,
    useToggleFollow,
} from '@/features/follow';

import * as followApi from '@/shared/api/mock/follow/get-follow';
import * as useFeatureModule from '@/shared/hooks/use-feature';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';
import { showToast } from '@/shared/ui/show-toast';

import {
    createTestQueryClient,
    renderHookWithProviders,
} from '@/tests/mocks/render-with-providers';

jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

const MARCO = {
    kind: 'fighter',
    slug: 'marco-reyes',
    name: 'Marco Reyes',
    meta: 'Lightweight · Gut Check',
    avatarUri: null,
} as const;

const GUT_CHECK = {
    kind: 'organization',
    slug: 'gut-check',
    name: 'Gut Check',
    meta: 'Regional MMA · Texas',
    avatarUri: null,
} as const;

const user = (id: string) => ({ id }) as UserDetails;

function useFollow() {
    return {
        toggle: useToggleFollow(),
        marco: useIsFollowing('fighter', 'marco-reyes'),
        fighters: useFollowing('fighter'),
        counts: useFollowCounts(),
    };
}

async function renderFollow(signedInAs: UserDetails | null = user('1')) {
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(userQueryKeys.me(), signedInAs);
    return renderHookWithProviders(useFollow, { queryClient });
}

describe('follow data', () => {
    it('follows and unfollows a fighter and an organisation', async () => {
        const { result } = await renderFollow();

        await act(() => result.current.toggle(MARCO));
        await act(() => result.current.toggle(GUT_CHECK));
        await waitFor(() => expect(result.current.counts.organizations).toBe(1));
        expect(result.current.marco.following).toBe(true);
        expect(result.current.fighters[0]?.name).toBe('Marco Reyes');
        expect(result.current.counts).toEqual({
            fighters: 1,
            organizations: 1,
        });

        await act(() => result.current.toggle(MARCO));
        await waitFor(() => expect(result.current.counts.fighters).toBe(0));
        expect(result.current.marco.following).toBe(false);
    });

    it('asks the organisation prompt only on the first organisation follow', async () => {
        const { result } = await renderFollow();

        const first = await act(() => result.current.toggle(GUT_CHECK));
        await act(() => result.current.toggle(GUT_CHECK));
        const again = await act(() => result.current.toggle(GUT_CHECK));

        expect(first?.askNotify).toBe(true);
        expect(again?.askNotify).toBe(false);
    });

    it('keeps follows per user id and across sign-out', async () => {
        const { result, queryClient } = await renderFollow();
        await act(() => result.current.toggle(MARCO));

        await act(async () => {
            queryClient.setQueryData(userQueryKeys.me(), user('2'));
        });
        await waitFor(() => expect(result.current.counts.fighters).toBe(0));

        await act(async () => {
            queryClient.setQueryData(userQueryKeys.me(), null);
        });
        expect(result.current.fighters).toEqual([]);

        await act(async () => {
            queryClient.setQueryData(userQueryKeys.me(), user('1'));
        });
        await waitFor(() => expect(result.current.marco.following).toBe(true));
    });

    it('queues changes made offline and syncs them once when back online', async () => {
        const { result } = await renderFollow();
        onlineManager.setOnline(false);

        await act(() => result.current.toggle(MARCO));
        await act(() => result.current.toggle(GUT_CHECK));
        await waitFor(() =>
            expect(result.current.marco).toEqual({
                following: true,
                queued: true,
            }),
        );

        await act(async () => onlineManager.setOnline(true));
        await waitFor(() => expect(result.current.marco.queued).toBe(false));
        expect(result.current.marco.following).toBe(true);
        expect(showToast).toHaveBeenCalledTimes(1);
        expect(showToast).toHaveBeenCalledWith({
            message: 'Back online · 2 changes synced',
        });
    });

    it('queues an online change the server rejects and sends it on the next replay', async () => {
        const send = jest
            .spyOn(followApi, 'sendFollowChanges')
            .mockRejectedValueOnce(new Error('Server down'));
        const { result, queryClient } = await renderFollow();

        await act(() => result.current.toggle(MARCO));
        await waitFor(() =>
            expect(result.current.marco).toEqual({
                following: true,
                queued: true,
            }),
        );

        await act(() => replayQueuedFollows(queryClient, '1'));
        await waitFor(() => expect(result.current.marco.queued).toBe(false));
        expect(send).toHaveBeenLastCalledWith([
            { id: 'fighter:marco-reyes', kind: 'fighter', slug: 'marco-reyes', following: true },
        ]);
        jest.restoreAllMocks();
    });

    it('does nothing for a guest or with the flag off', async () => {
        const guest = await renderFollow(null);
        expect(await guest.result.current.toggle(MARCO)).toBeNull();
        expect(await queryCacheStorage.getItem('greyball.follow.1')).toBeNull();

        jest.spyOn(useFeatureModule, 'useFeature').mockReturnValue({
            enabled: false,
            source: 'off',
        });
        const off = await renderFollow();
        expect(await off.result.current.toggle(MARCO)).toBeNull();
        expect(off.result.current.fighters).toEqual([]);
        expect(await queryCacheStorage.getItem('greyball.follow.1')).toBeNull();
        jest.restoreAllMocks();
    });
});
