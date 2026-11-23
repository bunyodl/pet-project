import { type Href, Link } from 'expo-router';
import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type SkipPillProps = { href: Href; tone?: 'dark' | 'light' };

const TONES = {
    dark: { pill: 'bg-on-dark/14', label: 'text-on-dark' },
    light: { pill: 'bg-on-dark', label: 'text-ink' },
} as const;

export function SkipPill({ href, tone = 'dark' }: SkipPillProps) {
    return (
        <Link href={href} asChild>
            <Pressable
                role="link"
                className={cn(
                    'absolute top-[56px] right-4 min-h-11 flex-row items-center rounded-full px-3.5',
                    TONES[tone].pill,
                )}
            >
                <Text
                    className={cn('text-body font-medium', TONES[tone].label)}
                >
                    Skip
                </Text>
            </Pressable>
        </Link>
    );
}
