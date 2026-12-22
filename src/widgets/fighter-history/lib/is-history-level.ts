import { HISTORY_LEVELS } from '../config/history-filters';
import type { HistoryLevel } from '../types/history.type';

export function isHistoryLevel(value: string): value is HistoryLevel {
    return HISTORY_LEVELS.some(level => level.value === value);
}
