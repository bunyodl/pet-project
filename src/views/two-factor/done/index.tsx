import { DoneScreen } from '@/views/two-factor/done/ui/done-screen';

import { TwoFactorOnGate } from '@/features/two-factor';

export function TwoFactorDone() {
    return <TwoFactorOnGate>{() => <DoneScreen />}</TwoFactorOnGate>;
}
