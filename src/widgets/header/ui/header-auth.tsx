import { type Href, router } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';

import { UserMenuPlaceholder } from './user-menu-placeholder';

const AUTH_TEXT = 'text-xs leading-[1.6] font-semibold';

type HeaderAuthProps = {
    user: UserDetails | null | undefined;
    isPending: boolean;
    signInHref: Href;
    signUpHref: string;
};

/** Header right side: skeletons, Sign in / Sign up, or the signed-in user. */
export function HeaderAuth({
    user,
    isPending,
    signInHref,
    signUpHref,
}: HeaderAuthProps) {
    return (
        <View className="min-w-0 flex-1 flex-row items-center justify-end gap-3">
            {isPending ? (
                <>
                    <Skeleton className="h-8 w-14 rounded-full" />
                    <Skeleton className="h-8 w-16 rounded-full" />
                </>
            ) : user ? (
                // Stands in for the web UserDropdown trigger until GM-213 mounts the menu.
                <UserMenuPlaceholder user={user} />
            ) : (
                <>
                    <Button
                        variant="text"
                        className="h-8 px-0"
                        textClassName={AUTH_TEXT}
                        onPress={() => router.navigate(signInHref)}
                    >
                        Sign in
                    </Button>
                    <Button
                        variant="secondary"
                        shape="greyball"
                        className="h-8"
                        textClassName={AUTH_TEXT}
                        onPress={() =>
                            router.navigate(routes.fromPath(signUpHref))
                        }
                    >
                        Sign up
                    </Button>
                </>
            )}
        </View>
    );
}
