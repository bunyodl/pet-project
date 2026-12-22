import { parseSlide } from '../lib/parse-slide';
import { WrappedGate } from './wrapped-gate';
import { WrappedPlayer } from './wrapped-player';

export function WrappedPlayerView({ slide }: { slide?: string }) {
    return (
        <WrappedGate
            render={story => (
                <WrappedPlayer story={story} slide={parseSlide(slide)} />
            )}
        />
    );
}
