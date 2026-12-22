import type { FansVsJudgesView } from '@/shared/config/routes';

import { FANS_VS_JUDGES_VIEWS } from '../config/fans-vs-judges-views';

export function isFansVsJudgesView(value: unknown): value is FansVsJudgesView {
    return FANS_VS_JUDGES_VIEWS.some(view => view.value === value);
}
