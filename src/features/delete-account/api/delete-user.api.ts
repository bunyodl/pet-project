import { authPost } from '@/shared/lib/session/auth-request';

export function deleteUser() {
    return authPost<{ success: boolean; message: string }>('/delete-user', {});
}
