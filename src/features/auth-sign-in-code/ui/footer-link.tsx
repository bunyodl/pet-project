import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface FooterLinkProps {
    label: string;
    onPress: () => void;
    muted?: boolean;
}

export function FooterLink({ label, onPress, muted }: FooterLinkProps) {
    return (
        <Pressable
            role="link"
            onPress={onPress}
            className="min-h-11 items-center justify-center active:opacity-70"
        >
            <Text
                className={cn(
                    'text-body font-semibold',
                    muted ? 'text-text-muted' : 'text-primary',
                )}
            >
                {label}
            </Text>
        </Pressable>
    );
}
