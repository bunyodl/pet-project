import { View } from 'react-native';

import type { FanShare } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

export function DarkSplitBar({
    leftPercent,
    drawPercent,
    rightPercent,
}: FanShare) {
    const segments = [
        { key: 'left', share: leftPercent, color: 'bg-primary' },
        { key: 'draw', share: drawPercent, color: 'bg-on-dark-track' },
        { key: 'right', share: rightPercent, color: 'bg-on-dark' },
    ].filter(segment => segment.share > 0);

    return (
        <View className="h-2 flex-row gap-0.5 overflow-hidden rounded-xs">
            {segments.map(segment => (
                <View
                    key={segment.key}
                    className={segment.color}
                    style={{ flex: segment.share }}
                />
            ))}
        </View>
    );
}
