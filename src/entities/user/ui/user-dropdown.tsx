import { type Href, usePathname, useRouter } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { AccountSettingsIcon } from '@/shared/assets/svg/account-settings-icon';
import { YourPredictionsIcon } from '@/shared/assets/svg/your-predictions-icon';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface UserDropdownProps {
    signOutSlot: ReactNode;
}

interface UserAvatarProps {
    username: string;
    image?: string | null;
    className: string;
}

function UserAvatar({ username, image, className }: UserAvatarProps) {
    return (
        <Avatar className={className}>
            {image ? (
                <AvatarImage src={image} alt={`${username} avatar`} />
            ) : null}
            <AvatarFallback
                className="bg-primary"
                textClassName="text-primary-foreground"
            >
                {initialsFormatter(username)}
            </AvatarFallback>
        </Avatar>
    );
}

export function UserDropdown({ signOutSlot }: UserDropdownProps) {
    const { data: currentUser } = useGetCurrentUser();
    const router = useRouter();
    const pathname = usePathname();

    if (!currentUser) return null;

    const { username, email, image } = currentUser;

    // The item closes the menu itself; a screen that is already the target
    // only closes, so `/me` is never stacked twice.
    const goTo = (href: Href, path: string) => () => {
        if (pathname !== path) router.push(href);
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Pressable
                    role="button"
                    aria-label="User menu"
                    hitSlop={8}
                    className="max-w-full min-w-0 flex-row items-center gap-2 rounded-md py-2"
                >
                    <UserAvatar
                        username={username}
                        image={image}
                        className="size-8 shrink-0"
                    />
                    <Text
                        numberOfLines={1}
                        className="max-w-[100px] min-w-[90px] flex-1 text-sm font-medium"
                    >
                        {username}
                    </Text>
                    <Icon
                        as={ChevronDown}
                        className="text-foreground size-4 shrink-0"
                    />
                </Pressable>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                className="w-[305px] rounded-[8px]"
            >
                <DropdownMenuItem className="p-0" onPress={goTo('/me', '/me')}>
                    <View className="w-full flex-row items-center gap-3 p-4">
                        <UserAvatar
                            username={username}
                            image={image}
                            className="size-10"
                        />
                        <View className="min-w-0 flex-col">
                            <Text
                                numberOfLines={1}
                                className="text-sm font-semibold"
                            >
                                {username}
                            </Text>
                            <Text
                                numberOfLines={1}
                                className="text-muted-foreground text-sm"
                            >
                                {email}
                            </Text>
                        </View>
                    </View>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="mx-2.5 my-0" />

                <DropdownMenuItem className="p-0" onPress={goTo('/me', '/me')}>
                    <View className="w-full flex-row items-center gap-2 px-5 py-5">
                        <YourPredictionsIcon width={20} height={20} />
                        <Text className="font-medium">Your Predictions</Text>
                    </View>
                </DropdownMenuItem>

                <DropdownMenuItem
                    className="p-0"
                    onPress={goTo('/me/settings', '/me/settings')}
                >
                    <View className="w-full flex-row items-center gap-2 px-5 py-5">
                        <AccountSettingsIcon width={20} height={20} />
                        <Text className="font-medium">Account Settings</Text>
                    </View>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="mx-2.5 my-0" />

                {signOutSlot}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
