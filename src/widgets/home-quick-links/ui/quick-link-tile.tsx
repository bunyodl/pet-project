import { type Href, Link } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type QuickLinkTileProps = {
    flag: FeatureName;
    href: Href;
    label: string;
    icon: ComponentProps<typeof Icon>['as'];
};

export function QuickLinkTile({ flag, href, label, icon }: QuickLinkTileProps) {
    return (
        <FeatureGate name={flag}>
            <Link href={href} asChild>
                <Pressable
                    role="link"
                    className="bg-surface flex-1 items-center gap-2 rounded-xl py-3.5 active:opacity-70"
                >
                    <Icon
                        as={icon}
                        stroke="light"
                        className="text-primary size-6"
                    />
                    <Text className="text-micro text-ink font-medium">
                        {label}
                    </Text>
                </Pressable>
            </Link>
        </FeatureGate>
    );
}
