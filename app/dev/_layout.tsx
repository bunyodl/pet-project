import { Redirect, Stack } from 'expo-router';

import { isDevRoutesEnabled } from '@/shared/lib/dev-routes';

export default function DevLayout() {
    if (!isDevRoutesEnabled()) {
        return <Redirect href="/" />;
    }
    return <Stack screenOptions={{ animation: 'none', headerShown: false }} />;
}
