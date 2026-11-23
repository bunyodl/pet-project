import { View } from 'react-native';

import {
    type AuthGateIntent,
    AuthGateSheet,
    useAuthGate,
} from '@/widgets/auth-gate-sheet';
import { SocialSignInGroup } from '@/widgets/social-sign-in';

import { Button } from '@/shared/ui/button';

const INTENTS: Array<{ label: string; intent: AuthGateIntent }> = [
    {
        label: 'Save event',
        intent: { kind: 'save-event', eventName: 'Gut Check 42' },
    },
    {
        label: 'Follow fighter',
        intent: { kind: 'follow-fighter', name: 'Marco Reyes' },
    },
    {
        label: 'Follow organization',
        intent: { kind: 'follow-organization', name: 'Gut Check' },
    },
    { label: 'Remind', intent: { kind: 'remind' } },
    { label: 'Predict', intent: { kind: 'predict' } },
];

export default function AuthGateSheetDemoScreen() {
    const { guard, sheetProps } = useAuthGate();

    return (
        <View className="bg-background pt-safe flex-1 gap-3 p-5">
            {INTENTS.map(({ label, intent }) => (
                <Button
                    key={label}
                    variant="outline"
                    onPress={() => guard(intent, () => undefined)}
                >
                    {label}
                </Button>
            ))}
            <AuthGateSheet
                {...sheetProps}
                socialSignIn={
                    <SocialSignInGroup
                        labelPrefix="Continue with"
                        providers={['apple', 'google']}
                    />
                }
            />
        </View>
    );
}
