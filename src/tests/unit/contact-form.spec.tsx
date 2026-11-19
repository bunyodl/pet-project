import { onlineManager } from '@tanstack/react-query';
import {
    cleanup,
    fireEvent,
    screen,
    waitFor,
} from '@testing-library/react-native';
import { View } from 'react-native';
import { toast } from 'sonner-native';

import { OverlayProvider } from '@/app-shell/providers/overlay-provider';

import { ContactForm } from '@/features/submit-contact';

import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const MESSAGE = 'QA test: please ignore this message.';

// The select panel anchors to its trigger by measuring it, which Jest's host
// views cannot do: stub `measure` on their shared prototype.
function MeasureStub({ children }: { children: React.ReactNode }) {
    return (
        <>
            <View
                ref={node => {
                    const proto = node && Object.getPrototypeOf(node);
                    if (proto) {
                        // RN's Jest mock `measure` never calls back.
                        proto.measure = (
                            callback: (...args: number[]) => void,
                        ) => callback(0, 0, 100, 40, 10, 100);
                    }
                }}
            />
            {children}
        </>
    );
}

function Wrapper({ children }: { children: React.ReactNode }) {
    return (
        <OverlayProvider>
            <MeasureStub>{children}</MeasureStub>
        </OverlayProvider>
    );
}

async function renderForm() {
    return renderWithProviders(<ContactForm />, { wrapper: Wrapper });
}

async function fillText(label: string, text: string) {
    await fireEvent.changeText(screen.getByLabelText(label), text);
}

async function fillPerson() {
    await fillText('Full name', 'QA Test');
    await fillText('E-mail', 'qa.user@example.com');
    await fillText('Message', MESSAGE);
}

async function chooseSubject(label: string) {
    await fireEvent.press(screen.getByLabelText('Subject'));
    await fireEvent.press(await screen.findByText(label));
}

const send = () => fireEvent.press(screen.getByText('Send'));

describe('Contact form', () => {
    // Inside the describe, so the form unmounts before the global afterEach
    // puts the app back online.
    afterEach(cleanup);

    it('sends the chosen athlete with the message, then empties the form', async () => {
        const api = mockApi()
            .on('GET', '/fighters', jsonFixture('fighter/get-fighters/search'))
            .on(
                'POST',
                '/support-request',
                jsonFixture('contact/post-support-request/success'),
            );
        await renderForm();
        await fillPerson();
        await chooseSubject('Athletes');
        await fireEvent.press(screen.getByLabelText('Select athlete'));
        await fireEvent.press(await screen.findByText('Khamzat Chimaev'));

        await send();

        expect(await screen.findByText('Success.')).toBeOnTheScreen();
        const [call] = api.callsTo('POST', '/support-request');
        expect(call?.body).toEqual({
            fullName: 'QA Test',
            email: 'qa.user@example.com',
            subject: 'Athletes: Khamzat Chimaev',
            description: MESSAGE,
        });
        expect(screen.getByLabelText('Full name').props.value).toBe('');
        expect(screen.getByLabelText('Message').props.value).toBe('');
        expect(screen.queryByLabelText('Select athlete')).toBeNull();
    });

    it('shows what is missing and sends nothing', async () => {
        const api = mockApi();
        await renderForm();

        await send();

        for (const text of [
            'Full name is required',
            'Email is required',
            'Subject is required',
            'Message is required',
        ]) {
            expect(await screen.findByText(text)).toBeOnTheScreen();
        }
        expect(api.calls).toHaveLength(0);
    });

    it('asks for the athlete when Athletes is chosen alone', async () => {
        const api = mockApi().on(
            'GET',
            '/fighters',
            jsonFixture('fighter/get-fighters/search'),
        );
        await renderForm();
        await fillPerson();
        await chooseSubject('Athletes');

        await send();

        expect(
            await screen.findByText(
                'Please select an option for the chosen subject',
            ),
        ).toBeOnTheScreen();
        expect(api.callsTo('POST', '/support-request')).toHaveLength(0);
    });

    it('shows the error from the API and keeps the typed values', async () => {
        mockApi().on(
            'POST',
            '/support-request',
            jsonFixture('event/get-events/no-pagination'),
        );
        const recorded = jsonFixture('event/get-events/no-pagination').json as {
            data: { message: string };
        };
        await renderForm();
        await fillPerson();
        await chooseSubject('Other');

        await send();

        expect(
            await screen.findByText(recorded.data.message),
        ).toBeOnTheScreen();
        expect(screen.getByLabelText('Full name').props.value).toBe('QA Test');
        expect(screen.getByLabelText('Message').props.value).toBe(MESSAGE);
    });

    it('sends nothing offline and says so', async () => {
        const api = mockApi();
        // The real toast needs the app's gesture root; its message is the check.
        const toastError = jest
            .spyOn(toast, 'error')
            .mockImplementation(() => 0);
        await renderForm();
        await fillPerson();
        await chooseSubject('Other');
        onlineManager.setOnline(false);

        await send();

        await waitFor(() =>
            expect(toastError).toHaveBeenCalledWith(OFFLINE_ACTION_MESSAGE),
        );
        expect(api.calls).toHaveLength(0);
    });
});
