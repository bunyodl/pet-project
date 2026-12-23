import Animated from 'react-native-reanimated';

import { useGetCurrentUser } from '@/entities/user';

import { FADE_IN, FADE_OUT } from '../config/flow-fade';
import { firstName } from '../lib/first-name';
import { flowView } from '../lib/flow-view';
import { useVerifyEmailQuery } from '../model/hooks/use-verify-email-query';
import { InboxState } from './inbox-state';
import { VerifiedState } from './verified-state';
import { VerifyingSkeleton } from './verifying-skeleton';

interface VerifyEmailFlowProps {
    token?: string;
    error?: string;
    email?: string;
}

export function VerifyEmailFlow({ token, error, email }: VerifyEmailFlowProps) {
    const verify = useVerifyEmailQuery(token);
    const { data: user } = useGetCurrentUser();

    const rejected = Boolean(error) || verify.isError;
    const view = flowView(Boolean(token), verify);

    return (
        <Animated.View
            key={view}
            entering={FADE_IN}
            exiting={FADE_OUT}
            className="absolute inset-0"
        >
            {view === 'verifying' ? <VerifyingSkeleton /> : null}
            {view === 'verified' ? (
                <VerifiedState firstName={firstName(user?.name ?? verify.data?.name)} />
            ) : null}
            {view === 'inbox' ? (
                <InboxState email={user?.email ?? email ?? null} rejected={rejected} />
            ) : null}
        </Animated.View>
    );
}
