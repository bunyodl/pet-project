import { MyPredictionsView } from '@/views/my-predictions';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function MePredictionsRoute() {
    return <MyPredictionsView />;
}
