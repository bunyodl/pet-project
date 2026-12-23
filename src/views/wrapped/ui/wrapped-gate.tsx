import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useWrapped, type WrappedStory } from '@/features/wrapped';

import { useGetCurrentUser } from '@/entities/user';

import { routes } from '@/shared/config/routes';

interface WrappedGateProps {
    render: (story: WrappedStory) => ReactNode;
}

export function WrappedGate({ render }: WrappedGateProps) {
    const { data: user } = useGetCurrentUser();
    const story = useWrapped();

    if (user === null) {
        return <Redirect href={routes.me} />;
    }
    if (story) {
        return render(story);
    }
    if (user === undefined) {
        return <View className="bg-navy flex-1" />;
    }

    return <Redirect href={routes.home} />;
}
