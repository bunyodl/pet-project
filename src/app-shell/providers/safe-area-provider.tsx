import type { ReactNode } from 'react';
import { SafeAreaListener } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';

// expo-router's root already mounts react-native-safe-area-context's SafeAreaProvider, so
// this one only pushes the insets Uniwind's free version needs for the *-safe classes.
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
