import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function GuestLink() {
    return (
        <Link href={routes.home} asChild>
            <Pressable
                role="link"
                className="min-h-11 items-center justify-center"
            >
                <Text className="text-body text-ink font-medium">
                    Continue as Guest
                </Text>
            </Pressable>
        </Link>
    );
}
