import { type Href, router } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import type { UserDetails } from '@/shared/lib/session/auth-client';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Skeleton } from '@/shared/ui/skeleton';
import { Text } from '@/shared/ui/text';
import { initialsFormatter } from '@/shared/utils/initials-formatter';

const AUTH_TEXT = 'text-xs leading-[1.6] font-semibold';

type HeaderAuthProps = {
    user: UserDetails | null | undefined;
    isPending: boolean;
    signInHref: string;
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
                <UserMenuPlaceholder user={user} />
            ) : (
                <>
                    <Button
                        variant="text"
                        className="h-8 px-0"
                        textClassName={AUTH_TEXT}
                        onPress={() => router.navigate(signInHref as Href)}
                    >
                        Sign in
                    </Button>
                    <Button
                        variant="secondary"
                        shape="greyball"
                        className="h-8"
                        textClassName={AUTH_TEXT}
                        onPress={() => router.navigate(signUpHref as Href)}
                    >
                        Sign up
                    </Button>
                </>
            )}
        </View>
    );
}

// Stands in for the web UserDropdown trigger until GM-213 mounts the menu.
function UserMenuPlaceholder({ user }: { user: UserDetails }) {
    return (
        <Pressable
            accessibilityRole="link"
            accessibilityLabel="User menu"
            className="flex-row items-center gap-2 py-2"
            onPress={() => router.navigate('/me')}
        >
            <Avatar className="size-8">
                {user.image ? (
                    <AvatarImage src={user.image} alt={user.username} />
                ) : null}
                <AvatarFallback
                    className="bg-primary"
                    textClassName="text-primary-foreground"
                >
                    {initialsFormatter(user.username)}
                </AvatarFallback>
            </Avatar>
            <Text
                numberOfLines={1}
                className="text-foreground max-w-[100px] min-w-[90px] flex-1 text-sm font-medium"
            >
                {user.username}
            </Text>
            <Icon as={ChevronDown} className="text-foreground size-4" />
        </Pressable>
    );
}
