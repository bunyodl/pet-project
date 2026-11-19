import { cleanup, fireEvent, screen } from '@testing-library/react-native';

import { OverlayProvider } from '@/app-shell/providers/overlay-provider';

import { ContactPage } from '@/views/contact';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const HAND_OFF = { subject: 'events', id: '59927', name: 'UFC 330' };

// The locked picker still asks for events; the shown name is the prefill.
function mockEvents() {
    mockApi().on(
        'GET',
        '/events',
        jsonFixture('event/get-events/search-fullname'),
    );
}

function renderPage(props: Parameters<typeof ContactPage>[0]) {
    return renderWithProviders(<ContactPage {...props} />, {
        wrapper: OverlayProvider,
    });
}

describe('Contact screen, suggest-edit hand-off', () => {
    afterEach(cleanup);

    it('starts locked on the subject and entity, and unlocks with the X', async () => {
        mockEvents();
        await renderPage(HAND_OFF);

        expect(screen.getByText('Events')).toBeOnTheScreen();
        expect(screen.getByText('UFC 330')).toBeOnTheScreen();
        const clear = screen.getAllByLabelText('Clear selection');
        expect(clear).toHaveLength(2);

        await fireEvent.press(clear[0] as (typeof clear)[number]);

        expect(screen.queryByLabelText('Clear selection')).toBeNull();
        expect(screen.getByText('Events')).toBeOnTheScreen();
        expect(screen.queryByText('UFC 330')).toBeNull();
        expect(screen.getByLabelText('Select event')).toBeOnTheScreen();
    });

    it.each([
        ['a bad id', { ...HAND_OFF, id: 'abc' }],
        ['no name', { ...HAND_OFF, name: undefined }],
    ])('does not prefill with %s', async (_label, props) => {
        mockEvents();
        await renderPage(props);

        expect(screen.getByLabelText('Subject')).toBeOnTheScreen();
        expect(screen.queryByLabelText('Clear selection')).toBeNull();
        expect(screen.queryByText('UFC 330')).toBeNull();
    });

    it('shows an empty, unlocked form when Contact is opened without params', async () => {
        mockEvents();
        const { rerender } = await renderPage(HAND_OFF);
        expect(screen.getByText('UFC 330')).toBeOnTheScreen();

        await rerender(<ContactPage />);

        expect(screen.queryByText('UFC 330')).toBeNull();
        expect(screen.queryByLabelText('Clear selection')).toBeNull();
        expect(screen.getByLabelText('Subject')).toBeOnTheScreen();
    });
});
