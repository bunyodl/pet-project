import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Text } from '@/shared/ui/text';

import { OctagonClip } from './octagon-clip';

const SIZES = {
    sm: { box: 32, text: 'text-xs', gap: 2, content: 4 },
    md: { box: 40, text: 'text-sm', gap: 2, content: 4 },
    lg: { box: 64, text: 'text-lg', gap: 2, content: 4 },
    xl: { box: 80, text: 'text-xl', gap: 2, content: 4 },
    profile: { box: 133, text: 'text-[28px] leading-none', gap: 3, content: 6 },
    profileOverview: {
        box: 70,
        text: 'text-base leading-none',
        gap: 2,
        content: 4,
    },
} as const;

interface OctagonAvatarProps {
    username: string;
    avatarUrl?: string | null;
    size?: keyof typeof SIZES;
    className?: string;
}

export function OctagonAvatar({
    username,
    avatarUrl,
    size = 'md',
    className,
}: OctagonAvatarProps) {
    const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);
    const { box, text, gap, content } = SIZES[size];
    const hasAvatar = Boolean(avatarUrl) && failedAvatarUrl !== avatarUrl;

    return (
        <View
            className={cn('relative', className)}
            style={{ width: box, height: box }}
        >
            <OctagonClip size={box} inset={0} className="bg-primary" />
            <OctagonClip
                size={box - 2 * gap}
                inset={gap}
                className="bg-white"
            />
            <OctagonClip
                size={box - 2 * content}
                inset={content}
                className="bg-avatar-fallback-bg"
            >
                {hasAvatar ? (
                    <Image
                        source={{ uri: avatarUrl ?? '' }}
                        contentFit="cover"
                        accessible
                        accessibilityLabel={`${username} avatar`}
                        style={StyleSheet.absoluteFill}
                        onError={() => setFailedAvatarUrl(avatarUrl ?? null)}
                    />
                ) : (
                    <Text
                        aria-hidden
                        className={cn('text-foreground font-semibold', text)}
                    >
                        {initialsFormatter(username)}
                    </Text>
                )}
            </OctagonClip>
        </View>
    );
}
