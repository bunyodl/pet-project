import { Redirect } from 'expo-router';
import { View } from 'react-native';

import { useWrapped } from '@/features/wrapped';

import { useGetCurrentUser } from '@/entities/user';

import { routes } from '@/shared/config/routes';

import { WrappedShareScreen } from './wrapped-share-screen';

export function WrappedShareView() {
    const { data: user } = useGetCurrentUser();
    const story = useWrapped();

    if (user === null) {
        return <Redirect href={routes.me} />;
    }
    if (story) {
        return <WrappedShareScreen story={story} />;
    }
    if (user === undefined) {
        return <View className="bg-background flex-1" />;
    }

    return <Redirect href={routes.home} />;
}
