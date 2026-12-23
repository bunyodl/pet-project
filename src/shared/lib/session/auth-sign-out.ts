import { authRequest } from '@/shared/lib/session/auth-request';
import { endSession } from '@/shared/lib/session/session-store';

export async function signOut() {
    const result = await authRequest<{ success: boolean }>('/sign-out', {
        method: 'POST',
    });
    if (!result.error) {
        await endSession();
    }
    return result;
}
