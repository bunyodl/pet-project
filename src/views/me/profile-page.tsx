import { useEffect } from 'react';
import { View } from 'react-native';
import { toast } from 'sonner-native';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';

import { ProfilePageSkeleton } from './profile-page-skeleton';
import { ProfilePageBody } from './ui/profile-page-body';

const LOAD_FAILED_MESSAGE = "We couldn't load your profile. Please try again.";

export function ProfilePage() {
    const { isPending, error } = useGetUserPredictionProfile();

    // One toast per failed load; the overview then shows the defaults.
    useEffect(() => {
        if (error)
            toast.error(extractApiErrorMessage(error, LOAD_FAILED_MESSAGE));
    }, [error]);

    if (isPending && !error) return <ProfilePageSkeleton />;

    return (
        <View className="flex-1" aria-label="My Profile">
            <ProfilePageBody />
        </View>
    );
}
