import { Link } from 'expo-router';
import { TrendingUp } from 'lucide-react-native';
import { Pressable } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { getTrendingHref } from '../lib/get-trending-href';

export function TrendingRow({ text }: { text: string }) {
    return (
        <Link href={getTrendingHref(text)} asChild>
            <Pressable
                role="link"
                className="border-divider min-h-13 flex-row items-center gap-3.5 border-b active:opacity-70"
            >
                <Icon
                    as={TrendingUp}
                    aria-hidden
                    className="text-text-muted size-4.5"
                />
                <Text className="text-body flex-1">{text}</Text>
            </Pressable>
        </Link>
    );
}
