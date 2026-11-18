import { Stack } from 'expo-router';

// No gate yet, on purpose: the dev-routes flag comes from GM-006's env module,
// built in the same wave, and the kit tasks must see their demo routes in
// production-mode web exports. GM-017b adds the gate
// `__DEV__ || env.EXPO_PUBLIC_DEV_ROUTES` (RULINGS R35).
export default function DevLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}
