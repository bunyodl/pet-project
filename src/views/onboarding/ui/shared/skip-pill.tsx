import { type Href, Link } from 'expo-router';
import { Pressable } from 'react-native';

import { TONES } from '@/views/onboarding/config/shared/skip-pill';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface SkipPillProps {
    href: Href;
    tone?: 'dark' | 'light';
}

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
                <Text className={cn('text-body font-medium', TONES[tone].label)}>Skip</Text>
            </Pressable>
        </Link>
    );
}
