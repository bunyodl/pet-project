import { Link } from 'expo-router';
import { X } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { Icon } from '@/shared/ui/icon';
import { Logo } from '@/shared/ui/logo';

export function WelcomeHeader() {
    return (
        <View className="flex-row items-center justify-between px-4 pt-[56px]">
            <Logo variant="white-g" height={40} />
            <Link href={routes.home} asChild>
                <Pressable
                    role="link"
                    aria-label="Close"
                    className="bg-on-dark/14 size-11 items-center justify-center rounded-full"
                >
                    <Icon
                        as={X}
                        strokeWidth={2}
                        className="text-on-dark size-5"
                    />
                </Pressable>
            </Link>
        </View>
    );
}
