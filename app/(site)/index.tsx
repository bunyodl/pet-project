import { HomePage } from '@/views/home';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function HomeRoute() {
    return <HomePage />;
}
