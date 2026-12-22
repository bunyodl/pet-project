import { WrappedGate } from './wrapped-gate';
import { WrappedInviteScreen } from './wrapped-invite-screen';

export function WrappedInviteView() {
    return (
        <WrappedGate render={story => <WrappedInviteScreen story={story} />} />
    );
}
