import { router } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import { Pressable } from 'react-native';

import type { UserDetails } from '@/shared/lib/session/auth-types';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function UserMenuPlaceholder({ user }: { user: UserDetails }) {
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
