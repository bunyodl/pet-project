import { View } from 'react-native';

import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';
import { withRedirect } from '@/shared/utils/with-redirect';

import { HeaderAuth } from './header-auth';
import { HeaderMenu } from './header-menu';
import { Logo } from './logo';

/** Phone header: menu, logo, and sign-in buttons or the signed-in user. */
export function Header() {
    const currentPath = useCurrentPath();
    const signInHref = withRedirect('/sign-in', currentPath);
    const signUpHref = withRedirect('/sign-up', currentPath);
    const { data: user, isPending } = useGetCurrentUser();

    return (
        <View className="pt-safe-offset-3 relative z-10 px-[14px]">
            <View className="flex-row items-center gap-2">
                <View className="flex-1 flex-row items-center gap-2">
                    <HeaderMenu
                        user={user}
                        isPending={isPending}
                        signInHref={signInHref}
                    />
                    <View className="pt-1">
                        <Logo />
                    </View>
                </View>
                <HeaderAuth
                    user={user}
                    isPending={isPending}
                    signInHref={signInHref}
                    signUpHref={signUpHref}
                />
            </View>
        </View>
    );
}
