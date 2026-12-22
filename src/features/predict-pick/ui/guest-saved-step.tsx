import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { GUEST_GATE_COPY, STEP_TITLE_CLASS } from '../config/guest-pick-copy';
import { SavedPickBanner } from './saved-pick-banner';

type GuestSavedStepProps = {
    pickLine: string;
    returnTo: string;
    socialSignIn?: ReactNode;
    onClose: () => void;
};

const OUTLINE_CLASS = 'h-12 flex-1 rounded-lg';
const OUTLINE_TEXT_CLASS = 'text-body font-medium';

export function GuestSavedStep({
    pickLine,
    returnTo,
    socialSignIn,
    onClose,
}: GuestSavedStepProps) {
    const router = useRouter();

    function leaveTo(href: ReturnType<typeof routes.signIn>) {
        onClose();
        router.push(href);
    }

    return (
        <>
            <SavedPickBanner pickLine={pickLine} />
            <View className="gap-1.5">
                <Text role="heading" className={STEP_TITLE_CLASS}>
                    {GUEST_GATE_COPY.title}
                </Text>
                <Text className="text-body text-text-secondary">
                    {GUEST_GATE_COPY.body}
                </Text>
            </View>
            {socialSignIn}
            <View className="flex-row gap-2.5">
                {isFeatureEnabled('signIn') ? (
                    <Button
                        variant="outline"
                        shape="default"
                        className={OUTLINE_CLASS}
                        textClassName={OUTLINE_TEXT_CLASS}
                        onPress={() => leaveTo(routes.signIn(returnTo))}
                    >
                        {GUEST_GATE_COPY.signInLabel}
                    </Button>
                ) : null}
                {isFeatureEnabled('signUp') ? (
                    <Button
                        variant="outline"
                        shape="default"
                        className={OUTLINE_CLASS}
                        textClassName={OUTLINE_TEXT_CLASS}
                        onPress={() => leaveTo(routes.signUp(returnTo))}
                    >
                        {GUEST_GATE_COPY.signUpLabel}
                    </Button>
                ) : null}
            </View>
            <Button
                variant="text"
                shape="default"
                className="h-11"
                textClassName="text-body text-text-secondary font-medium"
                onPress={onClose}
            >
                {GUEST_GATE_COPY.dismissLabel}
            </Button>
        </>
    );
}
