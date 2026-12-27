import { type Href, Link } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

interface EntityLinkProps {
    href: Href | null;
    className: string;
    children: ReactNode;
    onPress?: () => void;
    accessible?: boolean;
    'aria-label'?: string;
}

export function EntityLink({ href, className, children, onPress, ...a11y }: EntityLinkProps) {
    if (!href) {
        return (
            <View className={className} {...a11y}>
                {children}
            </View>
        );
    }

    return (
        <Link href={href} onPress={onPress} asChild>
            <Pressable role="link" className={className} {...a11y}>
                {children}
            </Pressable>
        </Link>
    );
}
