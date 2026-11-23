import { AuthBackHeader } from '@/views/auth-shell';

import { SignInForm, useSignInReturnTo } from '@/features/auth-sign-in';

import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { CreateAccountLine } from './ui/create-account-line';
import { SocialSignIn } from './ui/social-sign-in';

export function SignInPage() {
    const returnTo = useSignInReturnTo();

    return (
        <ScreenEnter>
            <AuthBackHeader />
            <KeyboardAwareScrollView contentContainerClassName="grow px-6 pt-7 pb-10">
                <SignInForm
                    socialSignIn={<SocialSignIn returnTo={returnTo} />}
                />
                <CreateAccountLine returnTo={returnTo} />
            </KeyboardAwareScrollView>
        </ScreenEnter>
    );
}
