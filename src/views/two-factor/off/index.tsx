import { OffScreen } from '@/views/two-factor/off/ui/off-screen';

import { TwoFactorOnGate } from '@/features/two-factor';

export function TwoFactorOff() {
    return <TwoFactorOnGate>{() => <OffScreen />}</TwoFactorOnGate>;
}
