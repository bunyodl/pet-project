import { useState } from 'react';

export function usePredictSheet() {
    const [fightId, setFightId] = useState<number | null>(null);

    return {
        open: ({ fightId: id }: { fightId: number }) => setFightId(id),
        sheetProps: {
            fightId,
            onFightChange: setFightId,
            onClose: () => setFightId(null),
        },
    };
}
