export type BreakdownTone = 'win' | 'loss' | 'neutral';

export interface BreakdownRowData {
    label: string;
    sub: string;
    value: string;
    tone: BreakdownTone;
}
