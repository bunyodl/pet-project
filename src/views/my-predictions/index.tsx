import { View } from 'react-native';

import { MyPredictionsHeader } from '@/widgets/my-predictions-header';
import { MyPredictionsPicks } from '@/widgets/my-predictions-picks';

import { useGetUserPredictionProfile } from '@/entities/prediction';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { MyPredictionsTopBar } from './ui/my-predictions-top-bar';
import { ProfileError } from './ui/profile-error';

export function MyPredictionsView() {
    const profile = useGetUserPredictionProfile();
    const stats = profile.data?.profile;
    const offline = !stats && profile.fetchStatus === 'paused';
    const failed = !stats && profile.isError;

    return (
        <ScreenEnter>
            <MyPredictionsPicks
                refetchHeader={profile.refetch}
                header={
                    <View>
                        <MyPredictionsTopBar />
                        {failed || offline ? (
                            <ProfileError
                                offline={offline}
                                onRetry={() => void profile.refetch()}
                            />
                        ) : (
                            <MyPredictionsHeader profile={stats} />
                        )}
                    </View>
                }
            />
        </ScreenEnter>
    );
}
