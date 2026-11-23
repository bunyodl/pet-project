// Native Google flow not built yet: both actions reject; callers show their fallback.
import type { AuthClientError } from '@/shared/lib/session/auth-client';

export async function startGoogleFlow(
    _flow: 'signIn' | 'connect',
    _options: { redirectTo: string },
): Promise<{ error: AuthClientError | null }> {
    throw new Error('Google sign-in is not available yet.');
}
