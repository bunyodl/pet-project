import type { components, operations } from '@/shared/api/generated/api.prod';

export type ApiSession = components['schemas']['Session'];

export type ApiLinkedAccount =
    operations['listUserAccounts']['responses'][200]['content']['application/json'][number];

export type ListedSession = Omit<ApiSession, 'token'> & { token?: string };

export interface SessionList {
    sessions: ListedSession[];
    currentId: string;
}
