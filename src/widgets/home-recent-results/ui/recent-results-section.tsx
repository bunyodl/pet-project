import { View } from 'react-native';

import { useRecentResults } from '../model/hooks/use-recent-results';
import { RecentResultsError } from './recent-results-error';
import { RecentResultsHeader } from './recent-results-header';
import { RecentResultsLoading } from './recent-results-loading';
import { ResultRow } from './result-row';

export function RecentResultsSection() {
    const state = useRecentResults();

    if (state.status === 'empty') {
        return null;
    }

    return (
        <View
            role="region"
            aria-label="Recent Results"
            className="gap-3.5 px-4 pt-9"
        >
            <RecentResultsHeader />
            {state.status === 'loading' ? <RecentResultsLoading /> : null}
            {state.status === 'error' ? (
                <RecentResultsError onRetry={state.retry} />
            ) : null}
            {state.status === 'ready' ? (
                <View>
                    {state.rows.map(row => (
                        <ResultRow key={row.id} row={row} />
                    ))}
                </View>
            ) : null}
        </View>
    );
}
