/*
 * Prediction reads against the dev API, with the existing web test account.
 * One sign-in, reads only: no POST or PUT to /predictions, nothing created
 * or changed on dev. Credentials come only from the environment.
 */
import { getEventPredictionStats } from '@/entities/prediction/api/get-event-prediction-stats.api';
import { getUserEventPrediction } from '@/entities/prediction/api/get-user-event-prediction.api';
import { getUserPicks } from '@/entities/prediction/api/get-user-picks.api';

import { authClient } from '@/shared/lib/session/auth-client';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';
import {
    assertLive,
    describeSignedIn,
    liveCredentials,
    pause,
} from './live-env';

assertLive();

function kind(value: unknown): string {
    if (value === null) return 'null';
    return Array.isArray(value) ? 'array' : typeof value;
}

/**
 * Where the keys or value types of `actual` differ from `expected`. A null on
 * either side passes: the fixture and the account hold different data.
 */
function shapeDiffs(actual: unknown, expected: unknown, at = '$'): string[] {
    if (actual === null || expected === null) return [];
    if (kind(actual) !== kind(expected)) {
        return [`${at}: ${kind(actual)}, fixture ${kind(expected)}`];
    }
    if (Array.isArray(actual) && Array.isArray(expected)) {
        const [model] = expected;
        if (model === undefined) return [];
        return actual.flatMap((item, index) =>
            shapeDiffs(item, model, `${at}[${index}]`),
        );
    }
    if (typeof actual !== 'object' || typeof expected !== 'object') return [];
    const have = actual as Record<string, unknown>;
    const want = expected as Record<string, unknown>;
    const keys = new Set([...Object.keys(have), ...Object.keys(want)]);
    return [...keys].flatMap(key =>
        key in have && key in want
            ? shapeDiffs(have[key], want[key], `${at}.${key}`)
            : [`${at}.${key}: ${key in have ? 'extra' : 'missing'}`],
    );
}

const data = <T>(id: string) => fixture<Envelope<T>>(id).data;

describeSignedIn('predictions on dev', () => {
    const credentials = liveCredentials();

    beforeAll(async () => {
        assertLive();
        // The sign-in limit is 3 per 10 s.
        await pause(4000);
        const { error } = await authClient.signIn.email({
            email: credentials?.email ?? '',
            password: credentials?.password ?? '',
        });
        expect(error).toBeNull();
    });

    afterAll(async () => {
        await authClient.signOut();
    });

    afterEach(() => pause(500));

    it('reads active and past picks in the shape of the fixtures', async () => {
        const active = await getUserPicks({
            status: 'active',
            limit: 3,
            offset: 0,
        });
        await pause(500);
        const past = await getUserPicks({
            status: 'past',
            limit: 3,
            offset: 0,
        });

        for (const [response, name] of [
            [active, 'active'],
            [past, 'past'],
        ] as const) {
            const model = data(
                `prediction/get-predictions-me-picks/constructed-${
                    response.events.length > 0 ? name : 'empty'
                }`,
            );
            expect(shapeDiffs(response, model)).toEqual([]);
        }
    });

    it('reads the predictions and the community stats of the first event', async () => {
        const first = (
            await getUserPicks({ status: 'active', limit: 3, offset: 0 })
        ).events[0];
        const slug =
            first?.slug ??
            (await getUserPicks({ status: 'past', limit: 3, offset: 0 }))
                .events[0]?.slug;
        expect(slug).toEqual(expect.any(String));
        if (!slug) return;

        const mine = await getUserEventPrediction(slug);
        const stats = await getEventPredictionStats({ eventSlug: slug });

        expect(
            shapeDiffs(
                mine,
                data(
                    'prediction/get-predictions-event-me/constructed-two-picks',
                ),
            ),
        ).toEqual([]);
        expect(stats.code).toBe(200);
        expect(
            shapeDiffs(
                stats.data,
                data('prediction/get-event-prediction-stats/with-votes'),
            ),
        ).toEqual([]);
    });
});
