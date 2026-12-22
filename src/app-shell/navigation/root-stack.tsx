import { Stack } from 'expo-router';

export function RootStack() {
    return (
        <Stack screenOptions={{ animation: 'none', headerShown: false }}>
            <Stack.Screen name="(site)" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="dev" />
            <Stack.Screen name="+not-found" />
        </Stack>
    );
}
