import { router } from 'expo-router';
import { BarChart3, Headphones } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { withUniwind } from 'uniwind';

import { GreyballMark } from '@/shared/assets/svg/greyball-mark';
import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { cn } from '@/shared/utils/cn';

const EventsIcon = withUniwind(BarChart3);
const ContactIcon = withUniwind(Headphones);

type NavItem = {
    href: '/' | '/events-hub' | '/contact';
    label: string;
};

const NAV_ITEMS: NavItem[] = [
    { href: '/', label: 'Home' },
    { href: '/events-hub', label: 'Events' },
    { href: '/contact', label: 'Contact' },
];

function NavIcon({
    href,
    isActive,
}: {
    href: NavItem['href'];
    isActive: boolean;
}) {
    const colorClassName = isActive ? 'accent-foreground' : 'accent-tone-3';
    if (href === '/') {
        return (
            <View className={isActive ? 'opacity-100' : 'opacity-60'}>
                <GreyballMark width={24} height={24} />
            </View>
        );
    }
    const Icon = href === '/events-hub' ? EventsIcon : ContactIcon;
    return <Icon size={24} strokeWidth={2} colorClassName={colorClassName} />;
}

/** Phone bottom bar: Home, Events, Contact. Active only on an exact path match. */
export function MobileStickyBottomNavBar() {
    const currentPath = useCurrentPath();

    return (
        <View className="border-line-1 bg-background pb-safe-offset-4 flex-row items-center justify-between border-t px-[50px] pt-4">
            {NAV_ITEMS.map(item => {
                const isActive = currentPath === item.href;
                return (
                    <Pressable
                        key={item.href}
                        accessibilityRole="link"
                        accessibilityState={{ selected: isActive }}
                        className="items-center gap-1"
                        hitSlop={8}
                        onPress={() => {
                            if (!isActive) router.navigate(item.href);
                        }}
                    >
                        <NavIcon href={item.href} isActive={isActive} />
                        <Text
                            className={cn(
                                'text-[13px] font-semibold tracking-[0.02em]',
                                isActive ? 'text-foreground' : 'text-tone-3',
                            )}
                        >
                            {item.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}
