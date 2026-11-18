export const LIVE_API_URL = process.env.EXPO_PUBLIC_API_URL ?? '';

export function assertLive(): void {
    if (process.env.GM_LIVE !== '1') {
        throw new Error('Live tests run only through `pnpm test:live`.');
    }
    if (new URL(LIVE_API_URL).host !== 'dev.api.greyball.com') {
        throw new Error('Live tests may call only dev.api.greyball.com.');
    }
}

export function liveCredentials(): { email: string; password: string } | null {
    const email = process.env.GREYBALL_LANDING_DEV_EMAIL;
    const password = process.env.GREYBALL_LANDING_DEV_PASSWORD;
    return email && password ? { email, password } : null;
}

export const describeSignedIn = liveCredentials() ? describe : describe.skip;

export function pause(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}
