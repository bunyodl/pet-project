import type { components, operations } from '@/shared/api/generated/api.prod';

export type ApiSession = components['schemas']['Session'];

export type ApiLinkedAccount =
    operations['listUserAccounts']['responses'][200]['content']['application/json'][number];

export interface SessionList {
    sessions: ApiSession[];
    currentId: string | null;
}
