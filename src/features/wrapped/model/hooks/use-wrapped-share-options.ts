import { useState } from 'react';

import type {
    WrappedShareBackground,
    WrappedShareOptions,
    WrappedShareStat,
} from '../../types/wrapped-share.type';

export function useWrappedShareOptions() {
    const [options, setOptions] = useState<WrappedShareOptions>({
        background: 'navy',
        hidden: [],
    });

    function setBackground(background: WrappedShareBackground) {
        setOptions(current => ({ ...current, background }));
    }

    function setShown(stat: WrappedShareStat, shown: boolean) {
        setOptions(current => ({
            ...current,
            hidden: shown
                ? current.hidden.filter(entry => entry !== stat)
                : [...current.hidden, stat],
        }));
    }

    return { options, setBackground, setShown };
}
