// The web sends the browser to Google, which returns it signed in. The app
// cannot: the session cookie would land in the browser, not the app. So both
// Google actions go through this seam, which rejects until the native flow
// (GM-506) replaces the body; callers then show the flow's fallback message.
import type { AuthClientError } from '@/shared/lib/session/auth-client';

export async function startGoogleFlow(
    _flow: 'signIn' | 'connect',
    _options: { redirectTo: string },
): Promise<{ error: AuthClientError | null }> {
    throw new Error('Google sign-in is not available yet.');
}
