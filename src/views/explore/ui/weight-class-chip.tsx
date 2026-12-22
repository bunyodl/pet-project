import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { Text } from '@/shared/ui/text';

import { getWeightClassHref } from '../lib/get-weight-class-href';

export function WeightClassChip({ weightClass }: { weightClass: string }) {
    return (
        <Link href={getWeightClassHref(weightClass)} asChild>
            <Pressable
                role="link"
                hitSlop={2}
                className="bg-surface rounded-pill h-10 justify-center px-4 active:opacity-70"
            >
                <Text className="text-body-sm font-medium">{weightClass}</Text>
            </Pressable>
        </Link>
    );
}
