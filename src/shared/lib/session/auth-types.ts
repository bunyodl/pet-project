import type { components } from '@/shared/api/generated/api.prod';

export interface AuthClientError {
    code?: string;
    message?: string;
    status: number;
}

export type AuthResult<T> =
    | { data: T; error: null }
    | { data: null; error: AuthClientError };

type ApiUser = components['schemas']['User'];

// The API sends null for these when unset.
export type SessionUser = Omit<ApiUser, 'image' | 'username'> & {
    image?: string | null;
    username?: string | null;
};
export type UserDetails = SessionUser & { username: string };

export interface SessionData {
    user: SessionUser;
    session: { expiresAt: string };
}

export interface LinkedAccount {
    id: string;
    providerId: string;
    accountId?: string;
}

export interface CallOptions {
    headers?: Record<string, string>;
}
