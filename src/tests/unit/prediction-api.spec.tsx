import { timeoutManager } from '@tanstack/react-query';
import { act, waitFor } from '@testing-library/react-native';

import {
    predictionQueryKeys,
    useGetEventPredictionStats,
    useGetUserEventPredictions,
    useGetUserPicks,
    useGetUserPicksInfinite,
    useUpdatePrediction,
} from '@/entities/prediction';
import type { GetUserPicksResponse } from '@/entities/prediction/api/contracts/get-user-picks.contract';
import { createPrediction } from '@/entities/prediction/api/create-prediction.api';
import { getEventPredictionStats } from '@/entities/prediction/api/get-event-prediction-stats.api';
import { getUserPicks } from '@/entities/prediction/api/get-user-picks.api';
import type { updatePrediction } from '@/entities/prediction/api/update-prediction.api';
import { refreshEventPredictionStats } from '@/entities/prediction/model/hooks/use-get-event-prediction-stats';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, type MockApi, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;
const SLUG = 'qa-community-predictions-results-59935';
const STATS_PATH = `/predictions/events/${SLUG}/stats`;
const PICKS_PATH = '/predictions/me/picks';
const EVENT_SLUG = 'constructed-fight-night-1';

// Query timers (an hour-long refetch interval) would keep Jest from exiting.
timeoutManager.setTimeoutProvider({
    setTimeout: (callback, delay) => setTimeout(callback, delay).unref(),
    clearTimeout: id => clearTimeout(id),
    setInterval: (callback, delay) => setInterval(callback, delay).unref(),
    clearInterval: id => clearInterval(id),
});

let api: MockApi;

beforeEach(async () => {
    // The session store keeps its cookie in memory between tests.
    await endSession();
    api = mockApi().on(
        'GET',
        '/auth/get-session',
        jsonFixture('user/auth-get-session/signed-out'),
    );
});

async function signIn() {
    await setSessionCookie(FAKE_COOKIE);
    api.on(
        'GET',
        '/auth/get-session',
        jsonFixture('user/auth-get-session/signed-in'),
    );
}

function predictionCalls() {
    return api.calls.filter(call => call.path.startsWith('/predictions'));
}

/** A hook's result once the current user is known (`null` = signed out). */
function withUser<T>(hook: () => T) {
    return () => {
        const { data: user } = useGetCurrentUser();
        return { user, result: hook() };
    };
}

describe('event prediction stats', () => {
    it('encodes the slug and asks past the edge cache only when told to', async () => {
        api.on('GET', '/predictions/events/a%20b/stats', {
            json: fixture('prediction/get-event-prediction-stats/with-votes'),
        });

        await getEventPredictionStats({ eventSlug: 'a b' });
        await getEventPredictionStats({
            eventSlug: 'a b',
            bypassEdgeCache: true,
        });

        const [plain, bypassed] = api.calls;
        expect(plain?.url.searchParams.has('fresh')).toBe(false);
        expect(bypassed?.url.searchParams.get('fresh')).toMatch(/^\d+$/);
    });

    it('loads the stats of an event and fails on an unknown one', async () => {
        const withVotes = fixture<Envelope<{ eventId: number }>>(
            'prediction/get-event-prediction-stats/with-votes',
        );
        api.on(
            'GET',
            STATS_PATH,
            jsonFixture('prediction/get-event-prediction-stats/with-votes'),
        );
        api.on(
            'GET',
            '/predictions/events/nope/stats',
            jsonFixture(
                'prediction/get-event-prediction-stats/error-unknown-slug',
            ),
        );

        const found = await renderHookWithProviders(() =>
            useGetEventPredictionStats({ eventSlug: SLUG, enabled: true }),
        );
        const missing = await renderHookWithProviders(() =>
            useGetEventPredictionStats({ eventSlug: 'nope', enabled: true }),
        );

        await waitFor(() =>
            expect(found.result.current.data?.eventId).toBe(
                withVotes.data.eventId,
            ),
        );
        await waitFor(() => expect(missing.result.current.isError).toBe(true));
    });

    it('refreshes past the edge cache and replaces the cached stats', async () => {
        api.on(
            'GET',
            STATS_PATH,
            jsonFixture('prediction/get-event-prediction-stats/without-votes'),
        );
        const { result, queryClient } = await renderHookWithProviders(() =>
            useGetEventPredictionStats({ eventSlug: SLUG, enabled: true }),
        );
        await waitFor(() => expect(result.current.data).toBeDefined());
        const before = result.current.data;
        api.on(
            'GET',
            STATS_PATH,
            jsonFixture('prediction/get-event-prediction-stats/with-votes'),
        );

        await act(async () => {
            await refreshEventPredictionStats(queryClient, SLUG);
        });

        const after = queryClient.getQueryData(
            predictionQueryKeys.eventStats(SLUG),
        );
        expect(after).not.toEqual(before);
        await waitFor(() => expect(result.current.data).toEqual(after));
        expect(api.calls.at(-1)?.url.searchParams.get('fresh')).toMatch(
            /^\d+$/,
        );
    });
});

describe('submitting and editing a prediction', () => {
    it('creates a prediction: JSON body out, 201 envelope accepted', async () => {
        api.on(
            'POST',
            '/predictions',
            jsonFixture('prediction/post-predictions/constructed-created'),
        );
        const body = {
            fightId: 910001,
            predictedWinnerId: 810001,
            predictedMethod: 'KO/TKO',
        } as const;

        const created = await createPrediction(body);

        expect(api.callsTo('POST', '/predictions')[0]?.body).toEqual(body);
        expect(created.createdPrediction.fightId).toBe(910001);
    });

    it('edits a prediction by id through the mutation hook', async () => {
        api.on(
            'PUT',
            '/predictions/7',
            jsonFixture('prediction/put-prediction/constructed-updated'),
        );
        const body = {
            predictedWinnerId: 810002,
            predictedMethod: 'Submission',
        } as const;
        const { result } = await renderHookWithProviders(() =>
            useUpdatePrediction(),
        );

        let updated: Awaited<ReturnType<typeof updatePrediction>> | undefined;
        await act(async () => {
            updated = await result.current.mutateAsync({
                predictionId: 7,
                body,
            });
        });

        expect(api.callsTo('PUT', '/predictions/7')[0]?.body).toEqual(body);
        expect(updated?.updatedPrediction.predictedMethod).toBe('Submission');
    });

    it('rejects with status 401 once the session has ended', async () => {
        api.on(
            'POST',
            '/predictions',
            jsonFixture(
                'prediction/get-predictions-me-profile/error-signed-out',
            ),
        );
        // The signed-out get-session answer from beforeEach proves it ended.

        await expect(
            createPrediction({
                fightId: 910001,
                predictedWinnerId: 810001,
                predictedMethod: 'KO/TKO',
            }),
        ).rejects.toMatchObject({ status: 401 });
    });
});

describe('signed-in reads', () => {
    it('sends status, limit and offset to the picks endpoint', async () => {
        api.on(
            'GET',
            PICKS_PATH,
            jsonFixture('prediction/get-predictions-me-picks/constructed-past'),
        );

        const picks = await getUserPicks({
            status: 'past',
            limit: 3,
            offset: 0,
        });

        expect(
            Object.fromEntries(api.calls[0]?.url.searchParams ?? []),
        ).toEqual({ status: 'past', limit: '3', offset: '0' });
        expect(picks.events[0]?.fights).toHaveLength(5);
    });

    it('sends nothing while signed out', async () => {
        const { result } = await renderHookWithProviders(
            withUser(() => ({
                events: useGetUserEventPredictions(EVENT_SLUG),
                picks: useGetUserPicks({
                    status: 'active',
                    limit: 3,
                    offset: 0,
                }),
                infinite: useGetUserPicksInfinite('active'),
            })),
        );

        await waitFor(() => expect(result.current.user).toBeNull());
        expect(predictionCalls()).toHaveLength(0);
        expect(result.current.result.events.fetchStatus).toBe('idle');
        expect(result.current.result.picks.fetchStatus).toBe('idle');
    });

    it('loads event predictions and picks once signed in', async () => {
        await signIn();
        api.on(
            'GET',
            `/predictions/event/${EVENT_SLUG}/me`,
            jsonFixture(
                'prediction/get-predictions-event-me/constructed-two-picks',
            ),
        ).on(
            'GET',
            PICKS_PATH,
            jsonFixture(
                'prediction/get-predictions-me-picks/constructed-empty',
            ),
        );

        const { result } = await renderHookWithProviders(() => ({
            events: useGetUserEventPredictions(EVENT_SLUG),
            picks: useGetUserPicks({ status: 'active', limit: 3, offset: 0 }),
        }));

        await waitFor(() =>
            expect(result.current.events.data?.predictions).toHaveLength(2),
        );
        await waitFor(() =>
            expect(result.current.picks.data?.eventsCount).toBe(0),
        );
    });

    it('pages picks by the number of events already received', async () => {
        await signIn();
        const active = fixture<Envelope<GetUserPicksResponse>>(
            'prediction/get-predictions-me-picks/constructed-active',
        );
        // The API holds three events; each answer gives the next ones.
        api.on('GET', PICKS_PATH, call => ({
            json: {
                ...active,
                data: {
                    eventsCount: 3,
                    events: active.data.events.slice(
                        Number(call.url.searchParams.get('offset')),
                        2,
                    ),
                },
            },
        }));

        const { result } = await renderHookWithProviders(() =>
            useGetUserPicksInfinite('active', {
                initialPageSize: 2,
                pageSize: 5,
            }),
        );
        await waitFor(() => expect(result.current.data).toHaveLength(2));
        expect(result.current.hasNextPage).toBe(true);
        await act(async () => {
            result.current.fetchNextPage();
        });

        await waitFor(() =>
            expect(
                api.callsTo('GET', PICKS_PATH).map(call => ({
                    offset: call.url.searchParams.get('offset'),
                    limit: call.url.searchParams.get('limit'),
                })),
            ).toEqual([
                { offset: '0', limit: '2' },
                { offset: '2', limit: '5' },
            ]),
        );
    });
});

describe('query keys', () => {
    it('all start with the prediction key, so sign-out clears them together', () => {
        const keys = [
            predictionQueryKeys.eventStats('x'),
            predictionQueryKeys.userEventPredictions('x'),
            predictionQueryKeys.picks(),
            predictionQueryKeys.picksList({
                status: 'past',
                limit: 3,
                offset: 0,
            }),
            predictionQueryKeys.picksInfinite('active'),
            predictionQueryKeys.profile(),
        ];

        for (const key of keys) {
            expect(key[0]).toBe('prediction');
        }
    });
});
