import type { AchievementDef } from '@/shared/api/mock/achievements/achievements';
import { hidden } from '@/shared/api/mock/achievements/catalog/hidden';
import { judging } from '@/shared/api/mock/achievements/catalog/judging';
import { limited } from '@/shared/api/mock/achievements/catalog/limited';
import { loyalty } from '@/shared/api/mock/achievements/catalog/loyalty';
import { milestones } from '@/shared/api/mock/achievements/catalog/milestones';
import { precision } from '@/shared/api/mock/achievements/catalog/precision';
import { seasonal } from '@/shared/api/mock/achievements/catalog/seasonal';
import { streaks } from '@/shared/api/mock/achievements/catalog/streaks';
import { underdog } from '@/shared/api/mock/achievements/catalog/underdog';

export const catalog: AchievementDef[] = [
    ...milestones,
    ...precision,
    ...underdog,
    ...streaks,
    ...judging,
    ...loyalty,
    ...seasonal,
    ...limited,
    ...hidden,
];
