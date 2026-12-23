import type { FanShare } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

export function fansAgree(fans: FanShare, total: { left: number; right: number }): number {
    if (total.left === total.right) {
        return fans.drawPercent;
    }
    return total.left > total.right ? fans.leftPercent : fans.rightPercent;
}
