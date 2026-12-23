import { Image as ExpoImage } from 'expo-image';
import { useState } from 'react';
import { View } from 'react-native';
import { withUniwind } from 'uniwind';

import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Text } from '@/shared/ui/text';

import { PORTRAIT_FILL } from '../config/hero-style';

const StyledImage = withUniwind(ExpoImage);

interface HeroPortraitProps {
    imageUri: string | null;
    fullName: string;
}

export function HeroPortrait({ imageUri, fullName }: HeroPortraitProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const src = getValidImageSrc(imageUri);
    const showImage = src !== null && src !== failedSrc;

    return (
        <View
            aria-hidden
            className={`${PORTRAIT_FILL} absolute right-0 bottom-0 h-75 w-57.5 items-center justify-center overflow-hidden rounded-tl-[120px]`}
        >
            {showImage ? (
                <StyledImage
                    source={{ uri: src }}
                    contentFit="cover"
                    onError={() => setFailedSrc(src)}
                    className="size-full"
                />
            ) : (
                <Text className="font-display text-section text-text-secondary">
                    {initialsFormatter(fullName)}
                </Text>
            )}
        </View>
    );
}
