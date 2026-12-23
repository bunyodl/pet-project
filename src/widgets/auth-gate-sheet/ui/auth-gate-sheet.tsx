import { type Href, useRouter } from 'expo-router';
import type { ReactNode } from 'react';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { BottomSheet } from '@/shared/ui/bottom-sheet';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import { type AuthGateIntent, getAuthGateCopy } from '../config/auth-gate-copy';
import { AuthGateActions } from './auth-gate-actions';
import { AuthGateHeading } from './auth-gate-heading';
import { AuthGatePredictActions } from './auth-gate-predict-actions';
import { BookmarkBadge } from './bookmark-badge';

const SHEET = 'gap-4.5';
const PREDICT_SHEET = 'gap-4 rounded-t-[24px]';

interface AuthGateSheetProps {
    intent: AuthGateIntent | null;
    open: boolean;
    onClose: () => void;
    socialSignIn?: ReactNode;
    returnFocusRef?: FocusTarget;
}

export function AuthGateSheet({
    intent,
    open,
    onClose,
    socialSignIn,
    returnFocusRef,
}: AuthGateSheetProps) {
    const router = useRouter();
    const returnTo = useCurrentPath();
    useHardwareBack(open, onClose);

    if (!intent) {
        return null;
    }
    const copy = getAuthGateCopy(intent);
    const isPredict = intent.kind === 'predict';

    function leaveTo(href: Href) {
        onClose();
        router.push(href);
    }
    const onSignUp = isFeatureEnabled('signUp')
        ? () => leaveTo(routes.signUp(returnTo))
        : undefined;
    const onSignIn = isFeatureEnabled('signIn')
        ? () => leaveTo(routes.signIn(returnTo))
        : undefined;
    const actionProps = { ...copy, onSignUp, onSignIn, onDismiss: onClose };

    return (
        <BottomSheet
            open={open}
            onOpenChange={next => {
                if (!next) {
                    onClose();
                }
            }}
            className={isPredict ? PREDICT_SHEET : SHEET}
            returnFocusRef={returnFocusRef}
        >
            {intent.kind === 'save-event' ? <BookmarkBadge /> : null}
            <AuthGateHeading title={copy.title} body={copy.body} large={isPredict} />
            {isPredict ? (
                <AuthGatePredictActions {...actionProps} socialSignIn={socialSignIn} />
            ) : (
                <AuthGateActions {...actionProps} />
            )}
        </BottomSheet>
    );
}
