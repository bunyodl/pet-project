import { useLocalSearchParams } from 'expo-router';

import { FighterPage } from '@/views/fighter';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function FighterRoute() {
    const { fighterSlug } = useLocalSearchParams<{ fighterSlug: string }>();

    return <FighterPage slug={fighterSlug} />;
}
