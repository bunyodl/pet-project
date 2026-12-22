import { useQuery } from '@tanstack/react-query';

import { getProfileAttended } from '@/shared/api/mock/profile-attended/get-profile-attended';
import { useFeature } from '@/shared/hooks/use-feature';

import { profileHeaderKeys } from '../query-keys';

export function useAttendedCount(): number | undefined {
    const { enabled } = useFeature('profileAttended');
    const { data } = useQuery({
        queryKey: profileHeaderKeys.attended(),
        queryFn: getProfileAttended,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });

    return data?.attendedCount;
}
