import type { useSheetContext } from '../model/hooks/use-sheet-context';
import type { PredictSheetProps } from './predict-pick.type';

type SheetContent = NonNullable<ReturnType<typeof useSheetContext>>;

export type PredictSheetContentProps = SheetContent &
    Omit<PredictSheetProps, 'fightId' | 'eventSlug'>;
