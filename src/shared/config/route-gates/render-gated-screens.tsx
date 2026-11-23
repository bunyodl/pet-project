import { Stack } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';

import type { ScreenGate } from './screen-gate';

export function renderGatedScreens(gates: ScreenGate[]) {
    return gates.map(({ flag, screens }) => (
        <Stack.Protected
            key={flag}
            guard={isFeatureEnabled(flag)}
            redirectTo={routes.home}
        >
            {screens.map(name => (
                <Stack.Screen key={name} name={name} />
            ))}
        </Stack.Protected>
    ));
}
