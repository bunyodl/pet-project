import { Image } from 'expo-image';
import { useState } from 'react';
import { View } from 'react-native';

import { OrgMark } from '@/shared/ui/org-mark';

type OrganizationLogoProps = {
    initials: string;
    logoUri: string | null;
    name: string;
};

export function OrganizationLogo({
    initials,
    logoUri,
    name,
}: OrganizationLogoProps) {
    const [failedUri, setFailedUri] = useState<string | null>(null);

    if (!logoUri || failedUri === logoUri)
        return <OrgMark initials={initials} />;

    return (
        <View className="greyball-border bg-surface size-13 shrink-0 overflow-hidden">
            <Image
                source={{ uri: logoUri }}
                alt={name}
                recyclingKey={logoUri}
                contentFit="contain"
                onError={() => setFailedUri(logoUri)}
                style={{ width: '100%', height: '100%' }}
            />
        </View>
    );
}
