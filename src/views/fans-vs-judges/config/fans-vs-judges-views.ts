import type { Controversy } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FansVsJudgesView } from '@/shared/config/routes';
import type { StatusTagProps } from '@/shared/ui/status-tag';

export const FANS_VS_JUDGES_VIEWS: readonly {
    value: FansVsJudgesView;
    label: string;
}[] = [
    { value: 'overview', label: 'Overview' },
    { value: 'live', label: 'Live vs After' },
    { value: 'cards', label: 'Fan Cards' },
];

export const CONTROVERSY: Record<
    Controversy,
    { label: string; line: string; variant: StatusTagProps['variant'] }
> = {
    low: {
        label: 'Low controversy',
        line: 'Most fans agree with the result',
        variant: 'final',
    },
    medium: {
        label: 'Medium controversy',
        line: 'Fans are split on the result',
        variant: 'neutral',
    },
    high: {
        label: 'High controversy',
        line: 'Most fans disagree with the result',
        variant: 'cancelled',
    },
};
