import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

export function SeeAllLink() {
    return (
        <FeatureGate name="saved">
            <Link href={routes.saved} asChild>
                <Pressable
                    role="link"
                    className="min-h-13 items-center justify-center active:opacity-70"
                >
                    <Text className="text-body text-primary font-medium">
                        See All
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
