import { View } from 'react-native';

import {
    SignInCodeForm,
    SignInCodeGate,
    useBackToSignIn,
} from '@/features/auth-sign-in-code';

import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';

export function SignInCodePage() {
    const backToSignIn = useBackToSignIn();

    return (
        <ScreenEnter>
            <View className="bg-background flex-1">
                <ScreenHeader
                    className="px-4"
                    backLabel="Back"
                    onBack={backToSignIn}
                />
                <SignInCodeGate>
                    {pending => <SignInCodeForm pending={pending} />}
                </SignInCodeGate>
            </View>
        </ScreenEnter>
    );
}
