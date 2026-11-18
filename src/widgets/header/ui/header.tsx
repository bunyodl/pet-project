import { Menu } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Icon } from '@/shared/ui/icon';

import { Logo } from './logo';

/** Phone header: menu button + logo. The menu sheet and auth buttons come in GM-016b. */
export function Header() {
    return (
        <View className="pt-safe-offset-3 px-[14px]">
            <View className="flex-row items-center gap-2">
                <View className="flex-1 flex-row items-center gap-2">
                    <Pressable
                        accessibilityRole="button"
                        accessibilityLabel="Open menu"
                        className="p-2"
                        hitSlop={8}
                    >
                        <Icon as={Menu} className="text-secondary size-6" />
                    </Pressable>
                    <Logo />
                </View>
            </View>
        </View>
    );
}
