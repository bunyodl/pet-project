import { act, waitFor } from '@testing-library/react-native';

import { useSubjectEntityOptions } from '@/features/submit-contact/model/hooks/use-subject-entity-options';
import type { ContactSubject } from '@/features/submit-contact/model/schemas/contact-form.schema';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

interface Props {
    subject: ContactSubject;
    search: string;
}

describe('useSubjectEntityOptions', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('searches athletes after 500 ms and keeps the query off the phone', async () => {
        const api = mockApi().on(
            'GET',
            '/fighters',
            jsonFixture('fighter/get-fighters/search'),
        );
        const { result, queryClient, rerender } = await renderHookWithProviders(
            (props: Props) => useSubjectEntityOptions(props),
            { initialProps: { subject: 'athletes', search: '' } as Props },
        );
        await waitFor(() => expect(result.current.options.length).toBe(2));
        const named = () =>
            api
                .callsTo('GET', '/fighters')
                .filter(call => call.url.searchParams.has('name'));

        await rerender({ subject: 'athletes', search: 'chi' });
        await act(() => jest.advanceTimersByTime(499));
        expect(named()).toHaveLength(0);

        await act(() => jest.advanceTimersByTime(1));
        await waitFor(() => expect(named()).toHaveLength(1));
        const params = named()[0]?.url.searchParams;
        expect(params?.get('name')).toBe('chi');
        expect(params?.get('nickname')).toBe('chi');
        expect(params?.get('limit')).toBe('10');
        expect(params?.get('offset')).toBe('0');
        await waitFor(() => expect(result.current.options.length).toBe(2));
        expect(result.current.options[0]).toMatchObject({
            value: 51748,
            label: 'Abdullakh Chimaev',
        });
        const cached = queryClient.getQueryCache().find({
            queryKey: ['contact-fighters', 'infinite', 'chi'],
        });
        expect(cached?.meta?.persist).toBe(false);
    });

    it('switches to organizations without asking for events', async () => {
        const api = mockApi()
            .on('GET', '/fighters', jsonFixture('fighter/get-fighters/search'))
            .on(
                'GET',
                '/organizations',
                jsonFixture('organization/get-organizations/list'),
            );
        const { result, rerender } = await renderHookWithProviders(
            (props: Props) => useSubjectEntityOptions(props),
            { initialProps: { subject: 'athletes', search: '' } as Props },
        );
        await act(() => jest.advanceTimersByTime(500));
        await waitFor(() => expect(result.current.options.length).toBe(2));

        await rerender({ subject: 'organizations', search: '' });
        await act(() => jest.advanceTimersByTime(500));
        await waitFor(() => expect(result.current.options.length).toBe(3));

        expect(api.callsTo('GET', '/organizations')).toHaveLength(1);
        expect(api.callsTo('GET', '/events')).toHaveLength(0);
    });
});
