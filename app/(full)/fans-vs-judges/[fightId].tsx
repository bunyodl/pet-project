import { useLocalSearchParams } from 'expo-router';

import { FansVsJudgesScreen } from '@/views/fans-vs-judges';

export default function FansVsJudgesFightIdRoute() {
    const { fightId } = useLocalSearchParams<{ fightId: string }>();

    return <FansVsJudgesScreen fightId={Number(fightId)} />;
}
