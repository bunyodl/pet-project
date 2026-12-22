import { PortalHost } from '@rn-primitives/portal';
import { fireEvent, screen } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { PredictSheet } from '@/features/predict-pick';
import {
    applyPendingPick,
    discardPendingPick,
    getPendingPick,
    savePendingPick,
} from '@/features/predict-pick/model/pending-pick-store';

import { eventQueryKeys } from '@/entities/event';

import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderWithProviders,
} from '@/tests/mocks/render-with-providers';

const mockPush = jest.fn();
jest.mock('expo-router', () => ({
    ...jest.requireActual('expo-router'),
    useRouter: () => ({ push: mockPush }),
}));

const FIGHT_ID = 517959;
const FAVOURITE_ID = 97289;
const SLUG = 'qa-community-predictions-before-the-fight-59934';
const RETURN_TO = `/events/${SLUG}`;
const ONE_HOUR_MS = 60 * 60 * 1000;
const SETTINGS = {
    blindPick: false,
    confirmBeforeSubmitting: false,
    vibration: false,
};

const eventDetails = fixture<{ data: { event: { startsAt: string } } }>(
    'event/get-event-details/scheduled-predictions',
);
const lockAt = Date.parse(eventDetails.data.event.startsAt) - ONE_HOUR_MS;

function Overlays({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
        </>
    );
}

async function renderSheet(signedIn: boolean) {
    jest.spyOn(Date, 'now').mockReturnValue(lockAt - ONE_HOUR_MS);
    if (signedIn) {
        await setSessionCookie(
            `${SESSION_COOKIE_NAME}=fake-token.fake-signature`,
        );
    }
    const api = mockApi()
        .on(
            'GET',
            '/auth/get-session',
            jsonFixture(
                signedIn
                    ? 'user/auth-get-session/signed-in'
                    : 'user/auth-get-session/signed-out',
            ),
        )
        .on(
            'GET',
            `/predictions/fights/${FIGHT_ID}/stats`,
            jsonFixture('prediction/get-fight-prediction-stats/with-votes'),
        )
        .on('GET', `/predictions/event/${SLUG}/me`, {
            json: { code: 200, message: 'Success.', data: { predictions: [] } },
        })
        .on(
            'GET',
            '/predictions/me/profile',
            jsonFixture(
                'prediction/get-predictions-me-profile/constructed-success',
            ),
        )
        .on(
            'GET',
            '/predictions/me/picks',
            jsonFixture(
                'prediction/get-predictions-me-picks/constructed-empty',
            ),
        )
        .on('POST', '/predictions', {
            json: jsonFixture('prediction/post-predictions/constructed-created')
                .json,
            status: 201,
        });
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(
        eventQueryKeys.detailsBySlug(SLUG),
        eventDetails.data,
    );
    const view = await renderWithProviders(
        <PredictSheet
            fightId={FIGHT_ID}
            returnTo={RETURN_TO}
            onFightChange={jest.fn()}
            onClose={jest.fn()}
            settings={SETTINGS}
        />,
        { queryClient, wrapper: Overlays },
    );
    return { api, unmount: view.unmount };
}

describe('predict as a guest', () => {
    beforeEach(async () => {
        await endSession();
        await discardPendingPick();
    });
    afterEach(() => jest.restoreAllMocks());

    it('keeps a guest pick on the phone without a request, then sends it once after sign-in', async () => {
        const guest = await renderSheet(false);
        await fireEvent.press(await screen.findByText('Robert Whittaker'));
        await fireEvent.press(screen.getByText('Decision'));
        await fireEvent.press(
            screen.getByRole('button', {
                name: 'Lock In Whittaker by Decision',
            }),
        );

        expect(
            await screen.findByText('Sign In to Lock It In'),
        ).toBeOnTheScreen();
        expect(screen.getByText('Whittaker by Decision')).toBeOnTheScreen();
        expect(getPendingPick()).toMatchObject({
            eventSlug: SLUG,
            fightId: FIGHT_ID,
            winnerId: FAVOURITE_ID,
            method: 'Decision',
            returnTo: RETURN_TO,
        });
        expect(
            guest.api.calls.filter(call => call.method !== 'GET'),
        ).toHaveLength(0);
        await guest.unmount();

        const member = await renderSheet(true);
        expect(
            await screen.findByText('Your Pick Is Waiting'),
        ).toBeOnTheScreen();
        expect(screen.getByText('Signed in as Ace')).toBeOnTheScreen();
        const confirm = screen.getByRole('button', { name: 'Confirm Pick' });
        await fireEvent.press(confirm);
        await fireEvent.press(confirm);

        expect(await screen.findByText('Pick Locked In!')).toBeOnTheScreen();
        expect(member.api.callsTo('POST', '/predictions')).toHaveLength(1);
        expect(member.api.callsTo('POST', '/predictions')[0]?.body).toEqual({
            fightId: FIGHT_ID,
            predictedWinnerId: FAVOURITE_ID,
            predictedMethod: 'Decision',
        });
        expect(getPendingPick()).toBeNull();
    });

    it('drops a pending pick once its event has locked, without sending it', async () => {
        await savePendingPick({
            eventSlug: SLUG,
            fightId: FIGHT_ID,
            winnerId: FAVOURITE_ID,
            method: 'Decision',
            savedAt: new Date(lockAt - ONE_HOUR_MS).toISOString(),
            lockAt,
            returnTo: RETURN_TO,
        });
        jest.spyOn(Date, 'now').mockReturnValue(lockAt);
        const send = jest.fn(() => Promise.resolve());

        await expect(applyPendingPick(send)).resolves.toBe('expired');
        expect(send).not.toHaveBeenCalled();
        expect(getPendingPick()).toBeNull();
    });
});
