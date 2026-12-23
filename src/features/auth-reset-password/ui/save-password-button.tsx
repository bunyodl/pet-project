import { View } from 'react-native';
import { KeyboardStickyView } from 'react-native-keyboard-controller';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

import { SAVE_LABEL } from '../config/reset-password-copy';

interface SavePasswordButtonProps {
    loading: boolean;
    onPress: () => void;
}

export function SavePasswordButton({ loading, onPress }: SavePasswordButtonProps) {
    const online = useIsOnline();

    return (
        <KeyboardStickyView>
            <View className="px-6 pb-10">
                {online ? (
                    <Button size="cta" loading={loading} onPress={onPress}>
                        {SAVE_LABEL}
                    </Button>
                ) : (
                    <OfflineDisabledButton label={SAVE_LABEL} />
                )}
            </View>
        </KeyboardStickyView>
    );
}
