import { View } from 'react-native';

import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { signInHref } from '@/shared/lib/session/sign-in-href';
import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';
import { withRedirect } from '@/shared/utils/with-redirect';

import { HeaderAuth } from './header-auth';
import { Logo } from './logo';

/** Phone header: logo and sign-in buttons or the signed-in user. */
export function Header() {
    const currentPath = useCurrentPath();
    const signUpHref = withRedirect('/sign-up', currentPath);
    const { data: user, isPending } = useGetCurrentUser();

    return (
        <View className="pt-safe-offset-3 relative z-10 px-[14px]">
            <View className="flex-row items-center gap-2">
                <View className="flex-1 flex-row items-center gap-2">
                    <View className="pt-1">
                        <Logo />
                    </View>
                </View>
                <HeaderAuth
                    user={user}
                    isPending={isPending}
                    signInHref={signInHref(currentPath)}
                    signUpHref={signUpHref}
                />
            </View>
        </View>
    );
}
