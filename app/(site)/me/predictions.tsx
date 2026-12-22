import { MyPredictionsView } from '@/views/my-predictions';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function MePredictionsRoute() {
    return <MyPredictionsView />;
}
