const DEFAULTS = {
    APP_VARIANT: 'development',
    EXPO_PUBLIC_APP_VARIANT: 'development',
    EXPO_PUBLIC_API_URL: 'https://dev.api.greyball.com/api/v1',
    EXPO_PUBLIC_WEB_ORIGIN: 'https://www.dev.greyball.com',
    EXPO_PUBLIC_DEV_ROUTES: '1',
};
const DEV_API_HOST = 'dev.api.greyball.com';

/**
 * The settings the preview export adds to `env`: every default whose
 * variable is not set yet. Throws when the API URL is not the dev API.
 * @param {Record<string, string | undefined>} env
 * @returns {Record<string, string>}
 */
export function previewExportEnv(env) {
    const apiUrl = env.EXPO_PUBLIC_API_URL;
    if (apiUrl) {
        let host = '';
        try {
            host = new URL(apiUrl).hostname;
        } catch {
            // Not a URL: refused below.
        }
        if (host !== DEV_API_HOST) {
            throw new Error(
                `EXPO_PUBLIC_API_URL must point at ${DEV_API_HOST}, the preview talks only to the dev API (got "${apiUrl}")`,
            );
        }
    }
    return Object.fromEntries(
        Object.entries(DEFAULTS).filter(([name]) => !env[name]),
    );
}
