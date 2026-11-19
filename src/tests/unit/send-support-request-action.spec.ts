import { sendSupportRequest } from '@/shared/api/support-request';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';

const payload = {
    fullName: '  QA Test  ',
    email: ' qa.user@example.com ',
    subject: ' Other ',
    description: '  QA test: please ignore this message.  ',
};

describe('sendSupportRequest', () => {
    it('sends the trimmed payload once and reports success', async () => {
        const api = mockApi().on(
            'POST',
            '/support-request',
            jsonFixture('contact/post-support-request/success'),
        );

        const result = await sendSupportRequest(payload);

        expect(result).toEqual({ success: true, message: 'Success.' });
        const calls = api.callsTo('POST', '/support-request');
        expect(calls).toHaveLength(1);
        expect(calls[0]?.body).toEqual({
            fullName: 'QA Test',
            email: 'qa.user@example.com',
            subject: 'Other',
            description: 'QA test: please ignore this message.',
        });
    });

    it('sends nothing when a field is invalid', async () => {
        const api = mockApi();

        const result = await sendSupportRequest({
            ...payload,
            description: 'too short',
        });

        expect(result.success).toBe(false);
        expect(result.errors?.description).toEqual([
            'Description must be at least 10 characters',
        ]);
        expect(result.message).toBe('Please fix the highlighted fields.');
        expect(api.calls).toHaveLength(0);
    });

    it('reports the API error message', async () => {
        mockApi().on(
            'POST',
            '/support-request',
            jsonFixture('event/get-events/no-pagination'),
        );
        const recorded = jsonFixture('event/get-events/no-pagination').json as {
            data: { message: string };
        };

        const result = await sendSupportRequest(payload);

        expect(result).toEqual({
            success: false,
            message: recorded.data.message,
        });
    });

    it('falls back to a general message when the request throws', async () => {
        mockApi().on('POST', '/support-request', () => {
            throw new Error('API Error');
        });

        const result = await sendSupportRequest(payload);

        expect(result).toEqual({
            success: false,
            message:
                'An error occurred while sending your support request. Please try again.',
        });
    });
});
