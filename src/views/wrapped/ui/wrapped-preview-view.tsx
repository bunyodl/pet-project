import { WrappedGate } from './wrapped-gate';
import { WrappedSlidePreview } from './wrapped-slide-preview';

export function WrappedPreviewView() {
    return (
        <WrappedGate render={story => <WrappedSlidePreview story={story} />} />
    );
}
