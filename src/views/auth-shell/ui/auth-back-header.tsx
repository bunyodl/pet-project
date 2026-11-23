import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';

const TOP_SPACE = 56;

export function AuthBackHeader() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const goBack = () =>
        router.canGoBack() ? router.back() : router.replace(routes.home);

    return (
        <View
            className="px-4"
            style={{ paddingTop: Math.max(TOP_SPACE - insets.top, 0) }}
        >
            <IconButton icon={ArrowLeft} label="Back" onPress={goBack} />
        </View>
    );
}
