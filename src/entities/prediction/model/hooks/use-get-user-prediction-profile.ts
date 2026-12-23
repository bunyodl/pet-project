import { useQuery } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { getUserPredictionProfile } from '../../api/get-user-prediction-profile.api';
import { predictionQueryKeys } from '../query-keys';

const LOAD_FAILED_MESSAGE = "We couldn't load your profile. Try again in a moment.";

interface UseGetUserPredictionProfileOptions {
    enabled?: boolean;
    silentError?: boolean;
}

export function useGetUserPredictionProfile({
    enabled = true,
    silentError = false,
}: UseGetUserPredictionProfileOptions = {}) {
    const { data: currentUser } = useGetCurrentUser();

    return useQuery({
        queryKey: predictionQueryKeys.profile(),
        queryFn: getUserPredictionProfile,
        enabled: enabled && Boolean(currentUser),
        meta: silentError ? undefined : { errorToast: LOAD_FAILED_MESSAGE },
    });
}
