import { useEffect } from 'react';

import type { RecentViewKind } from '../../types/recent-view.type';
import { recordRecentView } from '../recent-views-store';

interface RecordedView {
    kind: RecentViewKind;
    slug: string;
    name: string | undefined;
}

export function useRecordRecentView({ kind, slug, name }: RecordedView) {
    useEffect(() => {
        if (name) {
            void recordRecentView({ kind, slug, name });
        }
    }, [kind, slug, name]);
}
