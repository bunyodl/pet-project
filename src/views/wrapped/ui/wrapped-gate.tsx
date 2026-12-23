import { Redirect } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useWrapped, type WrappedStory } from '@/features/wrapped';

import { useGetCurrentUser } from '@/entities/user';

import { routes } from '@/shared/config/routes';
import { Spinner } from '@/shared/ui/spinner';

import { WrappedGateNotice } from './wrapped-gate-notice';

interface WrappedGateProps {
    render: (story: WrappedStory) => ReactNode;
}

export function WrappedGate({ render }: WrappedGateProps) {
    const { data: user, isError, fetchStatus, refetch } = useGetCurrentUser();
    const story = useWrapped();

    if (user === null) {
        return <Redirect href={routes.me} />;
    }
    if (story) {
        return render(story);
    }
    if (user === undefined && (isError || fetchStatus === 'paused')) {
        return <WrappedGateNotice onRetry={() => void refetch()} />;
    }
    if (user === undefined) {
        return (
            <View className="bg-navy flex-1 items-center justify-center">
                <Spinner className="text-on-dark size-6" />
            </View>
        );
    }

    return <Redirect href={routes.home} />;
}
