import Animated, { FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';

import { useGetCurrentUser } from '@/entities/user';

import { motion } from '@/shared/config/motion';

import { firstName } from '../lib/first-name';
import { useVerifyEmailQuery } from '../model/hooks/use-verify-email-query';
import { InboxState } from './inbox-state';
import { VerifiedState } from './verified-state';
import { VerifyingSkeleton } from './verifying-skeleton';

const FADE_IN = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);
const FADE_OUT = FadeOut.duration(motion.fast).reduceMotion(ReduceMotion.System);

type FlowView = 'inbox' | 'verifying' | 'verified';

function flowView(hasToken: boolean, verify: { isPending: boolean; isSuccess: boolean }): FlowView {
    if (!hasToken) {
        return 'inbox';
    }
    if (verify.isPending) {
        return 'verifying';
    }
    return verify.isSuccess ? 'verified' : 'inbox';
}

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
