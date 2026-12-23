import type { FlowView } from '../types/flow-view.type';

export function flowView(
    hasToken: boolean,
    verify: { isPending: boolean; isSuccess: boolean },
): FlowView {
    if (!hasToken) {
        return 'inbox';
    }
    if (verify.isPending) {
        return 'verifying';
    }
    return verify.isSuccess ? 'verified' : 'inbox';
}
