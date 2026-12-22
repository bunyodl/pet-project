import { useState } from 'react';

export function useStoryPause(setRunning: (running: boolean) => void) {
    const [held, setHeld] = useState(false);
    const [toggled, setToggled] = useState(false);

    const apply = (nextHeld: boolean, nextToggled: boolean) => {
        setHeld(nextHeld);
        setToggled(nextToggled);
        setRunning(!nextHeld && !nextToggled);
    };

    return {
        paused: held || toggled,
        toggle: () => apply(held, !toggled),
        hold: () => apply(true, toggled),
        release: () => apply(false, toggled),
    };
}
