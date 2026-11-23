import { type Href, Link } from 'expo-router';
import { Pressable } from 'react-native';

import { Text } from '@/shared/ui/text';

export function SkipPill({ href }: { href: Href }) {
    return (
        <Link href={href} asChild>
            <Pressable
                role="link"
                className="bg-on-dark/14 absolute top-[56px] right-4 min-h-11 flex-row items-center rounded-full px-3.5"
            >
                <Text className="text-body text-on-dark font-medium">Skip</Text>
            </Pressable>
        </Link>
    );
}
