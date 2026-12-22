import { Image } from 'expo-image';
import { useState } from 'react';
import { View } from 'react-native';

import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Text } from '@/shared/ui/text';

import { LOGO_INITIALS } from '../config/header-style';

type OrganizationLogoTileProps = {
    name: string;
    logoUri: string | null;
};

export function OrganizationLogoTile({
    name,
    logoUri,
}: OrganizationLogoTileProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);
    const src = getValidImageSrc(logoUri);
    const showImage = src !== null && src !== failedSrc;

    return (
        <View className="bg-background border-background greyball-border shadow-card -mt-12 size-24 items-center justify-center overflow-hidden rounded-none border-4">
            {showImage ? (
                <Image
                    source={{ uri: src }}
                    alt={`${name} logo`}
                    contentFit="contain"
                    onError={() => setFailedSrc(src)}
                    style={{ width: '100%', height: '100%' }}
                />
            ) : (
                <Text aria-hidden className={LOGO_INITIALS}>
                    {initialsFormatter(name)}
                </Text>
            )}
        </View>
    );
}
