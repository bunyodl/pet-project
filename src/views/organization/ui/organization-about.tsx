import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { ABOUT_LINES } from '../config/organization-config';

export function OrganizationAbout({ text }: { text: string | null }) {
    const [expanded, setExpanded] = useState(false);
    if (!text) {
        return null;
    }

    return (
        <View className="gap-1.5 px-4 pt-5">
            <Typography variant="card-title" role="heading" aria-level={2}>
                About
            </Typography>
            <Text
                numberOfLines={expanded ? undefined : ABOUT_LINES}
                className="text-body text-text-secondary leading-[1.6]"
            >
                {text}
            </Text>
            <Pressable
                role="button"
                aria-expanded={expanded}
                hitSlop={4}
                onPress={() => setExpanded(!expanded)}
                className="min-h-9 justify-center self-start active:opacity-70"
            >
                <Text className="text-body-sm text-primary font-semibold">
                    {expanded ? 'Less' : 'More'}
                </Text>
            </Pressable>
        </View>
    );
}
