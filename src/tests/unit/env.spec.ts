import { parseEnv } from '@/shared/config/parse-env';

const development = {
    EXPO_PUBLIC_API_URL: 'https://dev.api.greyball.com/api/v1',
    EXPO_PUBLIC_WEB_ORIGIN: 'https://www.dev.greyball.com',
    EXPO_PUBLIC_APP_VARIANT: 'development',
};

const productionApiUrl = 'https://api.greyball.com/api/v1';

function errorOf(raw: Record<string, string | undefined>): string {
    try {
        parseEnv(raw);
    } catch (error) {
        return error instanceof Error ? error.message : String(error);
    }
    throw new Error('parseEnv accepted an invalid environment');
}

describe('parseEnv', () => {
    it('accepts the development values', () => {
        expect(parseEnv(development)).toEqual({
            ...development,
            EXPO_PUBLIC_DEV_ROUTES: false,
        });
    });

    it('strips a trailing slash from the API URL', () => {
        const env = parseEnv({
            ...development,
            EXPO_PUBLIC_API_URL: 'https://dev.api.greyball.com/api/v1/',
        });
        expect(env.EXPO_PUBLIC_API_URL).toBe(
            'https://dev.api.greyball.com/api/v1',
        );
    });

    it.each([
        'EXPO_PUBLIC_API_URL',
        'EXPO_PUBLIC_WEB_ORIGIN',
        'EXPO_PUBLIC_APP_VARIANT',
    ])('rejects a missing %s and names it', name => {
        const message = errorOf({ ...development, [name]: undefined });
        expect(message).toMatch(/^Invalid environment:/);
        expect(message).toContain(`${name} is required`);
    });

    it('treats an empty value as missing', () => {
        expect(errorOf({ ...development, EXPO_PUBLIC_API_URL: '' })).toContain(
            'EXPO_PUBLIC_API_URL is required',
        );
    });

    it('rejects an http:// API URL or web origin', () => {
        expect(
            errorOf({
                ...development,
                EXPO_PUBLIC_API_URL: 'http://dev.api.greyball.com/api/v1',
            }),
        ).toContain('EXPO_PUBLIC_API_URL must be an https:// URL');
        expect(
            errorOf({
                ...development,
                EXPO_PUBLIC_WEB_ORIGIN: 'http://www.dev.greyball.com',
            }),
        ).toContain('EXPO_PUBLIC_WEB_ORIGIN must be a bare https:// origin');
    });

    it.each([
        'https://www.dev.greyball.com/',
        'https://www.dev.greyball.com/events',
        'https://www.dev.greyball.com?x=1',
    ])('rejects the web origin %s', origin => {
        expect(
            errorOf({ ...development, EXPO_PUBLIC_WEB_ORIGIN: origin }),
        ).toContain('EXPO_PUBLIC_WEB_ORIGIN must be a bare https:// origin');
    });

    it('rejects an unknown variant', () => {
        expect(
            errorOf({ ...development, EXPO_PUBLIC_APP_VARIANT: 'staging' }),
        ).toContain(
            'EXPO_PUBLIC_APP_VARIANT must be development, preview or production',
        );
    });

    it.each(['development', 'preview'])(
        'rejects the production API under %s',
        variant => {
            expect(
                errorOf({
                    ...development,
                    EXPO_PUBLIC_API_URL: productionApiUrl,
                    EXPO_PUBLIC_APP_VARIANT: variant,
                }),
            ).toContain(
                `EXPO_PUBLIC_API_URL must not point at production in the ${variant} variant`,
            );
        },
    );

    it('accepts the production API under production', () => {
        const env = parseEnv({
            EXPO_PUBLIC_API_URL: productionApiUrl,
            EXPO_PUBLIC_WEB_ORIGIN: 'https://greyball.com',
            EXPO_PUBLIC_APP_VARIANT: 'production',
        });
        expect(env.EXPO_PUBLIC_API_URL).toBe(productionApiUrl);
    });

    it('lists every failing variable in one error', () => {
        const message = errorOf({
            ...development,
            EXPO_PUBLIC_API_URL: undefined,
            EXPO_PUBLIC_WEB_ORIGIN: 'https://www.dev.greyball.com/',
        });
        expect(message).toContain('EXPO_PUBLIC_API_URL');
        expect(message).toContain('EXPO_PUBLIC_WEB_ORIGIN');
    });

    it('reports a variant rule together with another failure', () => {
        const message = errorOf({
            ...development,
            EXPO_PUBLIC_API_URL: productionApiUrl,
            EXPO_PUBLIC_WEB_ORIGIN: undefined,
        });
        expect(message).toContain('EXPO_PUBLIC_WEB_ORIGIN is required');
        expect(message).toContain(
            'EXPO_PUBLIC_API_URL must not point at production',
        );
    });

    describe('EXPO_PUBLIC_DEV_ROUTES', () => {
        it.each([
            ['unset', undefined],
            ['empty', ''],
            ['0', '0'],
        ])('is false when %s', (_label, value) => {
            const env = parseEnv({
                ...development,
                EXPO_PUBLIC_DEV_ROUTES: value,
            });
            expect(env.EXPO_PUBLIC_DEV_ROUTES).toBe(false);
        });

        it('is true for 1 under development', () => {
            const env = parseEnv({
                ...development,
                EXPO_PUBLIC_DEV_ROUTES: '1',
            });
            expect(env.EXPO_PUBLIC_DEV_ROUTES).toBe(true);
        });

        it('is rejected under preview', () => {
            expect(
                errorOf({
                    EXPO_PUBLIC_API_URL:
                        'https://stage.api.greyball.com/api/v1',
                    EXPO_PUBLIC_WEB_ORIGIN: 'https://www.stage.greyball.com',
                    EXPO_PUBLIC_APP_VARIANT: 'preview',
                    EXPO_PUBLIC_DEV_ROUTES: '1',
                }),
            ).toContain(
                'EXPO_PUBLIC_DEV_ROUTES is not allowed in the preview variant',
            );
        });

        it('is rejected under production', () => {
            expect(
                errorOf({
                    EXPO_PUBLIC_API_URL: productionApiUrl,
                    EXPO_PUBLIC_WEB_ORIGIN: 'https://greyball.com',
                    EXPO_PUBLIC_APP_VARIANT: 'production',
                    EXPO_PUBLIC_DEV_ROUTES: '1',
                }),
            ).toContain(
                'EXPO_PUBLIC_DEV_ROUTES is not allowed in the production variant',
            );
        });

        it('rejects any other value', () => {
            expect(
                errorOf({ ...development, EXPO_PUBLIC_DEV_ROUTES: 'yes' }),
            ).toContain('EXPO_PUBLIC_DEV_ROUTES must be 1, 0 or unset');
        });
    });
});
