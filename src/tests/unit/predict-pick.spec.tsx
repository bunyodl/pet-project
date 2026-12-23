import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { FighterCardCopyContext, PredictSheet } from '@/features/predict-pick';

import { eventQueryKeys } from '@/entities/event';
import { predictionQueryKeys } from '@/entities/prediction';

import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { endSession, setSessionCookie } from '@/shared/lib/session/session-store';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { createTestQueryClient, renderWithProviders } from '@/tests/mocks/render-with-providers';

const FIGHT_ID = 517959;
const FAVOURITE_ID = 97289;
const UNDERDOG_ID = 76318;
const SLUG = 'qa-community-predictions-before-the-fight-59934';
const ONE_HOUR_MS = 60 * 60 * 1000;
const SETTINGS = {
    blindPick: false,
    confirmBeforeSubmitting: false,
    vibration: false,
};

interface EventFixture {
    data: { event: { startsAt: string } };
}
interface StatsFixture {
    data: { fightPredictionStats: Record<string, unknown> };
}

const eventDetails = fixture<EventFixture>('event/get-event-details/scheduled-predictions');
const startsAt = Date.parse(eventDetails.data.event.startsAt);
const lockAt = startsAt - ONE_HOUR_MS;

function fightStats(underdogFighterId: number | null) {
    const recorded = fixture<StatsFixture>('prediction/get-fight-prediction-stats/with-votes');
    return {
        ...recorded,
        data: {
            fightPredictionStats: {
                ...recorded.data.fightPredictionStats,
                fightId: FIGHT_ID,
                totalPredictions: 412,
                underdogFighterId,
                winnerVotes: {
                    fighter1Id: FAVOURITE_ID,
                    fighter1Votes: 297,
                    fighter1Percentage: 72,
                    fighter2Id: UNDERDOG_ID,
                    fighter2Votes: 115,
                    fighter2Percentage: 28,
                },
            },
        },
    };
}

function userPicks(picks: { predictionId: number; method: string; winnerId: number }[]) {
    return {
        code: 200,
        message: 'Success.',
        data: {
            eventId: 1,
            predictions: picks.map(pick => ({
                predictionId: pick.predictionId,
                fightId: FIGHT_ID,
                predictedWinnerId: pick.winnerId,
                predictedMethod: pick.method,
            })),
        },
        timestamp: 1,
    };
}

function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

async function renderSheet({
    now = lockAt - 134 * 60_000,
    underdog = null,
    picks = [],
    cached = true,
    copy = 'predict',
    blindPick = false,
}: {
    now?: number;
    underdog?: number | null;
    picks?: { predictionId: number; method: string; winnerId: number }[];
    cached?: boolean;
    copy?: 'predict' | 'penalty';
    blindPick?: boolean;
} = {}) {
    jest.spyOn(Date, 'now').mockReturnValue(now);
    await setSessionCookie(`${SESSION_COOKIE_NAME}=fake-token.fake-signature`);
    const api = mockApi()
        .on('GET', '/auth/get-session', jsonFixture('user/auth-get-session/signed-in'))
        .on('GET', `/predictions/fights/${FIGHT_ID}/stats`, {
            json: fightStats(underdog),
        })
        .on('GET', `/events/${SLUG}/details`, { json: eventDetails })
        .on('GET', `/predictions/event/${SLUG}/me`, { json: userPicks(picks) })
        .on('POST', '/predictions', {
            json: jsonFixture('prediction/post-predictions/constructed-created').json,
            status: 201,
        })
        .on('PUT', /^\/predictions\/\d+$/, {
            json: jsonFixture('prediction/put-prediction/constructed-updated').json,
        });
    const queryClient = createTestQueryClient();
    if (cached) {
        queryClient.setQueryData(eventQueryKeys.detailsBySlug(SLUG), eventDetails.data);
    }
    const view = await renderWithProviders(
        <FighterCardCopyContext value={copy}>
            <PredictSheet
                fightId={FIGHT_ID}
                eventSlug={SLUG}
                onFightChange={jest.fn()}
                onClose={jest.fn()}
                settings={{ ...SETTINGS, blindPick }}
            />
        </FighterCardCopyContext>,
        { queryClient, wrapper: Overlays },
    );
    return { api, queryClient, unmount: view.unmount };
}

const lockInButton = (name: string) => screen.getByRole('button', { name });

describe('predict sheet', () => {
    beforeEach(() => endSession());
    afterEach(() => jest.restoreAllMocks());

    it('offers the three methods and sends a new pick as the API names it', async () => {
        const { api } = await renderSheet();

        expect(await screen.findByText('Who You Got?')).toBeOnTheScreen();
        expect(
            screen.getAllByRole('radio', {
                name: /^(KO\/TKO|Submission|Decision)$/,
            }),
        ).toHaveLength(3);
        expect(screen.queryByText(/Disqualification|Draw|No Contest/)).toBeNull();
        expect(
            screen.getByText('Picks lock in 2h 14m · you can change it until then'),
        ).toBeOnTheScreen();

        expect(await screen.findByText('Community · 412 picks')).toBeOnTheScreen();
        await fireEvent.press(screen.getByText('Robert Whittaker'));
        await fireEvent.press(screen.getByText('Decision'));
        expect(screen.queryByText(/Underdog/)).toBeNull();
        await fireEvent.press(lockInButton('Lock In Whittaker by Decision'));

        await waitFor(() => expect(api.callsTo('POST', '/predictions')).toHaveLength(1));
        expect(api.callsTo('POST', '/predictions')[0]?.body).toEqual({
            fightId: FIGHT_ID,
            predictedWinnerId: FAVOURITE_ID,
            predictedMethod: 'Decision',
        });
        expect(await screen.findByText('Locked In: Whittaker by Decision')).toBeOnTheScreen();
    });

    it('updates the saved pick instead of creating another', async () => {
        const { api } = await renderSheet({
            picks: [
                {
                    predictionId: 5001,
                    method: 'KO/TKO',
                    winnerId: FAVOURITE_ID,
                },
            ],
        });

        expect(await screen.findByText('Locked In: Whittaker by KO/TKO')).toBeOnTheScreen();
        expect(screen.getByText("You're with 72% of fans.")).toBeOnTheScreen();

        await fireEvent.press(screen.getByRole('button', { name: 'Edit Pick' }));
        await fireEvent.press(screen.getByText('Submission'));
        await fireEvent.press(lockInButton('Lock In Whittaker by Submission'));

        await waitFor(() => expect(api.callsTo('PUT', '/predictions/5001')).toHaveLength(1));
        expect(api.callsTo('PUT', '/predictions/5001')[0]?.body).toEqual({
            predictedWinnerId: FAVOURITE_ID,
            predictedMethod: 'Submission',
        });
        expect(api.callsTo('POST', '/predictions')).toHaveLength(0);
    });

    it('makes the user choose again when the saved method is not one of the three', async () => {
        const { api } = await renderSheet({
            picks: [
                {
                    predictionId: 5001,
                    method: 'Disqualification',
                    winnerId: FAVOURITE_ID,
                },
            ],
        });

        expect(
            await screen.findByText('Locked In: Whittaker by Disqualification'),
        ).toBeOnTheScreen();
        await fireEvent.press(screen.getByRole('button', { name: 'Edit Pick' }));
        expect(screen.queryByRole('button', { name: /Disqualification/ })).toBeNull();
        await fireEvent.press(lockInButton('Lock In Whittaker'));
        expect(api.calls.filter(call => call.method !== 'GET')).toHaveLength(0);

        await fireEvent.press(screen.getByText('Decision'));
        await fireEvent.press(lockInButton('Lock In Whittaker by Decision'));
        await waitFor(() => expect(api.callsTo('PUT', '/predictions/5001')).toHaveLength(1));
        expect(api.callsTo('PUT', '/predictions/5001')[0]?.body).toEqual({
            predictedWinnerId: FAVOURITE_ID,
            predictedMethod: 'Decision',
        });
    });

    it('loads the event when it is not cached yet', async () => {
        const { api } = await renderSheet({ cached: false });

        expect(await screen.findByText('Who You Got?')).toBeOnTheScreen();
        expect(api.callsTo('GET', `/events/${SLUG}/details`)).toHaveLength(1);
    });

    it('is read-only from one hour before the start', async () => {
        const { api } = await renderSheet({
            now: lockAt,
            picks: [
                {
                    predictionId: 5001,
                    method: 'Decision',
                    winnerId: UNDERDOG_ID,
                },
            ],
        });

        expect(await screen.findByText('Picks are locked')).toBeOnTheScreen();
        expect(await screen.findByText('Chimaev by Decision')).toBeOnTheScreen();
        expect(screen.queryByRole('button', { name: /Lock In/ })).toBeNull();
        expect(screen.queryByText('Decision')).toBeNull();
        expect(api.calls.filter(call => call.method !== 'GET')).toHaveLength(0);
    });

    it('still refreshes the picks when the sheet closes during the request', async () => {
        const { api, queryClient, unmount } = await renderSheet();
        const invalidate = jest.spyOn(queryClient, 'invalidateQueries');

        await fireEvent.press(await screen.findByText('Robert Whittaker'));
        await fireEvent.press(screen.getByText('Decision'));
        await fireEvent.press(lockInButton('Lock In Whittaker by Decision'));
        await unmount();

        await waitFor(() => expect(api.callsTo('POST', '/predictions')).toHaveLength(1));
        await waitFor(() =>
            expect(invalidate).toHaveBeenCalledWith({
                queryKey: predictionQueryKeys.all,
            }),
        );
    });

    it('shows the underdog chip only when the stats name an underdog', async () => {
        await renderSheet({ underdog: UNDERDOG_ID });

        expect(await screen.findByText('Underdog · +5 XP')).toBeOnTheScreen();
        expect(screen.getByText('18-7-0')).toBeOnTheScreen();
        expect(screen.queryByText(/of picks/)).toBeNull();
        expect(screen.queryByText('Underdog +5')).toBeNull();
        await fireEvent.press(screen.getByText('Khamzat Chimaev'));
        expect(screen.getByText('Underdog +5')).toBeOnTheScreen();
    });

    it('shows the Penalty Pick card copy: a plain Underdog tag and each pick share', async () => {
        await renderSheet({ underdog: UNDERDOG_ID, copy: 'penalty' });

        expect(await screen.findByText('Underdog')).toBeOnTheScreen();
        expect(screen.queryByText('Underdog · +5 XP')).toBeNull();
        expect(screen.getByText('18-7-0 · 72% of picks')).toBeOnTheScreen();
        expect(screen.getByText('13-1-0 · 28% of picks')).toBeOnTheScreen();
    });

    it('keeps the pick share off the Penalty Pick cards while blind pick is on', async () => {
        await renderSheet({ underdog: UNDERDOG_ID, copy: 'penalty', blindPick: true });

        expect(await screen.findByText('Underdog')).toBeOnTheScreen();
        expect(screen.getByText('18-7-0')).toBeOnTheScreen();
        expect(screen.queryByText(/of picks/)).toBeNull();
    });
});
