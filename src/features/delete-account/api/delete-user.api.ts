import { authPost } from '@/shared/lib/session/auth-request';
import type { AuthResult } from '@/shared/lib/session/auth-types';

interface DeleteUserData {
    success: boolean;
    message: string;
}

export function deleteUser(): Promise<AuthResult<DeleteUserData>> {
    return authPost<DeleteUserData>('/delete-user', {});
}
