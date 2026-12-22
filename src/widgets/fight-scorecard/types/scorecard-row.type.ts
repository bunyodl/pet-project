import type { RoundScore } from '@/features/score-round';

export type ScorecardRow =
    | {
          kind: 'scored';
          round: number;
          score: RoundScore;
          editable: boolean;
          note: string | null;
      }
    | { kind: 'open'; round: number }
    | { kind: 'locked'; round: number; caption: string };
