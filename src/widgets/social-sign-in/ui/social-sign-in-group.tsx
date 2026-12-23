import { View } from 'react-native';

import type { SocialLabelPrefix, SocialProvider } from '../config/providers';
import { useSocialPress } from '../model/hooks/use-social-press';
import { useSocialProviders } from '../model/hooks/use-social-providers';
import { SocialButton } from './social-button';

interface SocialSignInGroupProps {
    labelPrefix: SocialLabelPrefix;
    onApple?: () => unknown;
    onGoogle?: () => unknown;
    providers?: SocialProvider[];
}

export function SocialSignInGroup({
    labelPrefix,
    onApple,
    onGoogle,
    providers,
}: SocialSignInGroupProps) {
    const fromFlags = useSocialProviders();
    const { pending, press } = useSocialPress({
        apple: onApple,
        google: onGoogle,
    });

    return (
        <View className="gap-2.5">
            {(providers ?? fromFlags).map(provider => (
                <SocialButton
                    key={provider}
                    provider={provider}
                    labelPrefix={labelPrefix}
                    loading={pending === provider}
                    disabled={pending !== null && pending !== provider}
                    onPress={() => press(provider)}
                />
            ))}
        </View>
    );
}
