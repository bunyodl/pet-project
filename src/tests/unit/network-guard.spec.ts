describe('network guard', () => {
    it('rejects every request a test did not mock', async () => {
        await expect(
            fetch('https://dev.api.greyball.com/api/v1/events'),
        ).rejects.toThrow(
            'Unit tests must not use the network: GET ' +
                'https://dev.api.greyball.com/api/v1/events. ' +
                'Use mockApi() from @/tests/mocks/mock-api.',
        );
        await expect(
            fetch(new URL('https://example.com/form'), { method: 'post' }),
        ).rejects.toThrow(
            'Unit tests must not use the network: POST https://example.com/form.',
        );
    });

    it('sets the env defaults the app needs', () => {
        expect(process.env.EXPO_PUBLIC_API_URL).toBe(
            'https://dev.api.greyball.com/api/v1',
        );
        expect(process.env.EXPO_PUBLIC_WEB_ORIGIN).toBe(
            'https://www.dev.greyball.com',
        );
        expect(process.env.EXPO_PUBLIC_APP_VARIANT).toBe('development');
    });
});
