import { isUnauthorizedError } from '@/entities/user/api/is-unauthorized-error';

import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';
import { createAPIResponseError } from '@/shared/utils/create-api-response-error';
import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';
import {
    isNotFoundError,
    isNotFoundResponse,
} from '@/shared/utils/handle-api-error';
import { isErrorResponse } from '@/shared/utils/is-error-response';

// Recorded dev responses, copied verbatim from reference/api/fixtures.
// get-event-details/error-unknown-slug.json
const notFound: APIErrorResponse = {
    code: 422,
    message: 'Core exception',
    data: { name: 'CoreException', code: 1000, message: 'Event not found' },
    timestamp: 1795023268061,
};
// get-events/no-pagination.json
const validationError: APIErrorResponse = {
    code: 422,
    message: 'Core exception',
    data: {
        name: 'CoreException',
        code: 1002,
        data: {
            context: 'PaginationAdapter',
            errors: [
                {
                    property: 'limit',
                    message: [
                        'limit must be a number conforming to the specified constraints',
                        'The value has to be 0 or positive',
                    ],
                },
                {
                    property: 'offset',
                    message: [
                        'offset must be a number conforming to the specified constraints',
                        'The value has to be 0 or positive',
                    ],
                },
            ],
        },
        message: 'Invalid input data was provided.',
    },
    timestamp: 1795023265211,
};
// get-organization-events/error-no-status.json
const badRequest: APIErrorResponse = {
    code: 400,
    message: 'Bad Request',
    data: null,
    timestamp: 1795023277863,
};
// get-predictions-me-profile/error-signed-out.json
const signedOut: APIErrorResponse = {
    code: 401,
    message: 'Unauthorized error.',
    data: null,
    timestamp: 1795023281721,
};
// get-event-prediction-stats/without-votes.json
const success: APIResponse<{ eventId: number; fights: unknown[] }> = {
    code: 200,
    message: 'Success.',
    data: { eventId: 59927, fights: [] },
    timestamp: 1795023279820,
};

// The error apiClient throws for a non-2xx JSON answer.
function clientError(body: APIErrorResponse): Error {
    return Object.assign(
        new Error((body.data?.message ?? body.message) || 'API Error'),
        { status: body.code, data: body },
    );
}

describe('extractApiErrorMessage', () => {
    it('returns the fallback for anything that is not an Error', () => {
        expect(extractApiErrorMessage(notFound, 'Fallback')).toBe('Fallback');
        expect(extractApiErrorMessage('boom', 'Fallback')).toBe('Fallback');
        expect(extractApiErrorMessage(null, 'Fallback')).toBe('Fallback');
    });

    it('prefers the nested data.message', () => {
        expect(extractApiErrorMessage(clientError(notFound), 'Fallback')).toBe(
            'Event not found',
        );
        expect(
            extractApiErrorMessage(clientError(validationError), 'Fallback'),
        ).toBe('Invalid input data was provided.');
    });

    it('uses the envelope message when data is null', () => {
        expect(
            extractApiErrorMessage(clientError(badRequest), 'Fallback'),
        ).toBe('Bad Request');
        expect(extractApiErrorMessage(clientError(signedOut), 'Fallback')).toBe(
            'Unauthorized error.',
        );
    });

    it('uses the error message when there is no API data', () => {
        const error = new Error('HTTP error! status: 502');

        expect(extractApiErrorMessage(error, 'Fallback')).toBe(
            'HTTP error! status: 502',
        );
    });

    it('returns the fallback for the generic "API Error" message', () => {
        expect(extractApiErrorMessage(new Error('API Error'), 'Fallback')).toBe(
            'Fallback',
        );
        expect(extractApiErrorMessage(new Error(''), 'Fallback')).toBe(
            'Fallback',
        );
    });
});

describe('isErrorResponse', () => {
    it('is true for the recorded error bodies', () => {
        for (const body of [notFound, validationError, badRequest, signedOut]) {
            expect(isErrorResponse(body)).toBe(true);
        }
    });

    it('is false for a success envelope', () => {
        expect(isErrorResponse(success)).toBe(false);
    });

    it('treats null data as an error from code 300', () => {
        expect(isErrorResponse({ ...success, code: 300, data: null })).toBe(
            true,
        );
        expect(isErrorResponse({ ...success, code: 299, data: null })).toBe(
            false,
        );
    });
});

describe('createAPIResponseError', () => {
    it('carries the code as status, the data and the whole payload', () => {
        const error = createAPIResponseError(notFound, 'Could not load');

        expect(error).toBeInstanceOf(Error);
        expect(error).toMatchObject({
            status: 422,
            data: notFound.data,
            payload: notFound,
        });
    });

    it('uses the fallback message, as the web does', () => {
        // The web passes the envelope, not an Error, to
        // extractApiErrorMessage, so the message is always the fallback.
        expect(createAPIResponseError(notFound, 'Could not load').message).toBe(
            'Could not load',
        );
        expect(createAPIResponseError(signedOut, 'Sign in').message).toBe(
            'Sign in',
        );
    });
});

describe('isNotFoundResponse', () => {
    it('is true for 422 and 404 codes only', () => {
        expect(isNotFoundResponse(notFound)).toBe(true);
        expect(isNotFoundResponse(validationError)).toBe(true);
        expect(isNotFoundResponse({ ...notFound, code: 404 })).toBe(true);
        expect(isNotFoundResponse(badRequest)).toBe(false);
        expect(isNotFoundResponse(signedOut)).toBe(false);
    });
});

describe('isNotFoundError', () => {
    it('is true for an Error with status 422 or 404', () => {
        expect(isNotFoundError(clientError(notFound))).toBe(true);
        expect(
            isNotFoundError(Object.assign(new Error('x'), { status: 404 })),
        ).toBe(true);
    });

    it('is false for other statuses and for non-Errors', () => {
        expect(isNotFoundError(clientError(badRequest))).toBe(false);
        expect(isNotFoundError(clientError(signedOut))).toBe(false);
        expect(isNotFoundError(new Error('no status'))).toBe(false);
        expect(isNotFoundError({ status: 422 })).toBe(false);
        expect(isNotFoundError(undefined)).toBe(false);
    });
});

describe('isUnauthorizedError', () => {
    it('is true for anything whose status is 401', () => {
        expect(isUnauthorizedError(clientError(signedOut))).toBe(true);
        expect(isUnauthorizedError({ status: 401 })).toBe(true);
    });

    it('is false otherwise', () => {
        expect(isUnauthorizedError(clientError(notFound))).toBe(false);
        expect(isUnauthorizedError(new Error('Unauthorized'))).toBe(false);
        expect(isUnauthorizedError(null)).toBe(false);
        expect(isUnauthorizedError(401)).toBe(false);
    });
});
