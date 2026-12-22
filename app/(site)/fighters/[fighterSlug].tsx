import { useLocalSearchParams } from 'expo-router';

import { FighterPage } from '@/views/fighter';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function FighterRoute() {
    const { fighterSlug } = useLocalSearchParams<{ fighterSlug: string }>();

    return <FighterPage slug={fighterSlug} />;
}
