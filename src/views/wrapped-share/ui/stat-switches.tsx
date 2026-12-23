import {
    WRAPPED_SHARE_STATS,
    type WrappedShareOptions,
    type WrappedShareStat,
} from '@/features/wrapped';

import { Switch } from '@/shared/ui/switch';

import { WRAPPED_SHARE_SCREEN_COPY as COPY } from '../config/wrapped-share-screen';
import { ShareSection } from './share-section';

interface StatSwitchesProps {
    hidden: WrappedShareOptions['hidden'];
    onChange: (stat: WrappedShareStat, shown: boolean) => void;
}

export function StatSwitches({ hidden, onChange }: StatSwitchesProps) {
    return (
        <ShareSection title={COPY.showOn} className="gap-1">
            {WRAPPED_SHARE_STATS.map(stat => (
                <Switch
                    key={stat.id}
                    label={stat.label}
                    checked={!hidden.includes(stat.id)}
                    onCheckedChange={shown => onChange(stat.id, shown)}
                    className="border-divider min-h-12 border-b"
                />
            ))}
        </ShareSection>
    );
}
