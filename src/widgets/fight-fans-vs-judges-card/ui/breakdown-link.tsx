import { type Href, Link } from 'expo-router';
import { ChevronRight } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function BreakdownLink({ href }: { href: Href }) {
    return (
        <Link href={href} asChild>
            <Pressable
                role="link"
                className="border-border min-h-13 flex-row items-center justify-between gap-3 rounded-lg border px-4 active:opacity-70"
            >
                <Text className="text-body text-ink font-medium">
                    Round-by-round breakdown
                </Text>
                <Icon as={ChevronRight} className="text-icon-muted size-4.5" />
            </Pressable>
        </Link>
    );
}
