import { Image } from 'expo-image';
import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Text } from '@/shared/ui/text';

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

// Web's octagon (corners cut at 30%) equals the square cut by a square of
// side 0.7 × √2 × S turned 45° about the centre. React Native has no
// clip-path, so two `overflow-hidden` views do the cut.
const DIAMOND_RATIO = 0.7 * Math.SQRT2;

interface OctagonClipProps {
    size: number;
    inset: number;
    className: string;
    children?: ReactNode;
}

function OctagonClip({ size, inset, className, children }: OctagonClipProps) {
    const diamond = size * DIAMOND_RATIO;
    const diamondOffset = (size - diamond) / 2;

    return (
        <View
            className="absolute overflow-hidden"
            style={{ top: inset, left: inset, width: size, height: size }}
        >
            <View
                className="absolute overflow-hidden"
                style={{
                    top: diamondOffset,
                    left: diamondOffset,
                    width: diamond,
                    height: diamond,
                    transform: [{ rotate: '45deg' }],
                }}
            >
                <View
                    className={cn(
                        'absolute items-center justify-center',
                        className,
                    )}
                    style={{
                        top: -diamondOffset,
                        left: -diamondOffset,
                        width: size,
                        height: size,
                        transform: [{ rotate: '-45deg' }],
                    }}
                >
                    {children}
                </View>
            </View>
        </View>
    );
}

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
