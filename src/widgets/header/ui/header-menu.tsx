import { type Href, router } from 'expo-router';
import { Menu } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { isDevRoutesEnabled } from '@/shared/lib/dev-routes';
import type { UserDetails } from '@/shared/lib/session/auth-client';
import { Icon } from '@/shared/ui/icon';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/shared/ui/sheet';
import { Text } from '@/shared/ui/text';

import {
    MENU_LEGAL_LINKS,
    MENU_NAV_LINKS,
    type MenuLink,
} from '../lib/constants';
import { Logo } from './logo';
import { MenuAuthButton } from './menu-auth-button';
import { MenuSocialLinks } from './menu-social-links';

type HeaderMenuProps = {
    user: UserDetails | null | undefined;
    isPending: boolean;
    signInHref: string;
};

/** The slide-in menu: main links, former footer links, socials, auth. */
export function HeaderMenu({ user, isPending, signInHref }: HeaderMenuProps) {
    const [open, setOpen] = useState(false);
    const legalLinks: MenuLink[] = isDevRoutesEnabled()
        ? [...MENU_LEGAL_LINKS, { href: '/dev', label: 'Dev screens' }]
        : MENU_LEGAL_LINKS;

    const go = (href: Href) => {
        setOpen(false);
        router.navigate(href);
    };

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Open menu"
                    className="p-2"
                    hitSlop={2}
                >
                    <Icon as={Menu} className="text-secondary size-6" />
                </Pressable>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-[322px] p-6">
                <SheetHeader className="p-0">
                    <SheetTitle>
                        <Logo onPress={() => setOpen(false)} />
                    </SheetTitle>
                </SheetHeader>
                <View className="mt-8 flex-col gap-6">
                    {MENU_NAV_LINKS.map(link => (
                        <Pressable
                            key={link.label}
                            accessibilityRole="link"
                            onPress={() => go(link.href)}
                        >
                            <Text className="text-fighter-text text-base font-medium">
                                {link.label}
                            </Text>
                        </Pressable>
                    ))}
                </View>
                <View className="mt-auto flex-col gap-6">
                    <View className="flex-col gap-[14px]">
                        {legalLinks.map(link => (
                            <Pressable
                                key={link.label}
                                accessibilityRole="link"
                                onPress={() => go(link.href)}
                            >
                                <Text className="text-secondary text-xs leading-normal font-normal">
                                    {link.label}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                    <MenuSocialLinks />
                    <MenuAuthButton
                        user={user}
                        isPending={isPending}
                        onSignIn={() => go(signInHref as Href)}
                    />
                </View>
            </SheetContent>
        </Sheet>
    );
}
