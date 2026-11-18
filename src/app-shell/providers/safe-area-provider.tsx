import type { ReactNode } from 'react';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

// expo-router's root already mounts react-native-safe-area-context's
// SafeAreaProvider (with server metrics on web), so a second one would only
// measure again. This provider adds what Uniwind's free version needs for the
// *-safe classes: the insets, pushed to it whenever they change.
export function SafeAreaProvider({ children }: { children: ReactNode }) {
    return (
        <SafeAreaListener
            onChange={({ insets }) => {
                Uniwind.updateInsets(insets);
            }}
        >
            {children}
        </SafeAreaListener>
    );
}
