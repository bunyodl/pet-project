import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ForgotPasswordFlow } from '@/features/auth-forgot-password';

import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';
import { ScreenEnter } from '@/shared/ui/screen-enter';

const HEADER_TOP = 56;

export function ForgotPasswordPage() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <ScreenEnter>
            <View
                className="px-4"
                style={{ paddingTop: Math.max(insets.top, HEADER_TOP) }}
            >
                <IconButton
                    icon={ArrowLeft}
                    label="Back to sign in"
                    onPress={() => router.replace(routes.signIn())}
                />
            </View>
            <ForgotPasswordFlow />
        </ScreenEnter>
    );
}
