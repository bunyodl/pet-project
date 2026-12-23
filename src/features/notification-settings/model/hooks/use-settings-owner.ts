import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

const GUEST_OWNER = 'guest';

export function useSettingsOwner(): string | undefined {
    const { data: user } = useGetCurrentUser();
    if (user === undefined) {
        return undefined;
    }
    return user?.id ?? GUEST_OWNER;
}
