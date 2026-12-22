import { useLocalSearchParams } from 'expo-router';

import { UnlockPreview } from '@/views/unlock';

export default function UnlockDev() {
    const { kind } = useLocalSearchParams<{ kind?: string }>();

    return <UnlockPreview kind={kind} />;
}
