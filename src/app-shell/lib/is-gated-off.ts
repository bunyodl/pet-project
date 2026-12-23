import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { ScreenGate } from '@/shared/config/route-gates/screen-gate';

export function isGatedOff(gates: ScreenGate[], screen: string): boolean {
    return gates.some(
        ({ flag, screens }) =>
            !isFeatureEnabled(flag) &&
            (screens.includes(screen) || screens.includes(`${screen}/index`)),
    );
}
