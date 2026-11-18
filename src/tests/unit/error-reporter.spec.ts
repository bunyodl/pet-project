import { reportError, setErrorReporter } from '@/shared/lib/error-reporter';

describe('error reporter', () => {
    afterEach(() => {
        setErrorReporter(null);
        jest.restoreAllMocks();
    });

    it('does nothing and prints nothing when no reporter is set', () => {
        const consoleSpies = (['log', 'info', 'warn', 'error'] as const).map(
            name => jest.spyOn(console, name).mockImplementation(() => {}),
        );

        expect(() => reportError(new Error('boom'), { a: 1 })).not.toThrow();
        for (const spy of consoleSpies) {
            expect(spy).not.toHaveBeenCalled();
        }
    });

    it('passes the error and its context to the reporter', () => {
        const reporter = jest.fn();
        const error = new Error('boom');
        setErrorReporter(reporter);

        reportError(error, { endpoint: '/events', status: 500 });

        expect(reporter).toHaveBeenCalledTimes(1);
        expect(reporter).toHaveBeenCalledWith(error, {
            endpoint: '/events',
            status: 500,
        });
    });

    it('does not break the caller when the reporter throws', () => {
        setErrorReporter(() => {
            throw new Error('reporter down');
        });

        expect(() => reportError(new Error('boom'))).not.toThrow();
    });

    it('stops reporting once the reporter is cleared', () => {
        const reporter = jest.fn();
        setErrorReporter(reporter);
        setErrorReporter(null);

        reportError(new Error('boom'));

        expect(reporter).not.toHaveBeenCalled();
    });
});
