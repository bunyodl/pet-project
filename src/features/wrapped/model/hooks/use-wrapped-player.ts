import { WRAPPED_SLIDES } from '../../config/slide-registry';
import type { WrappedStory } from '../../types/wrapped-story.type';
import { useScreenReader } from './use-screen-reader';
import { useSlideNavigation } from './use-slide-navigation';
import { useSlideTimeline } from './use-slide-timeline';
import { useStoryPause } from './use-story-pause';

export function useWrappedPlayer(story: WrappedStory, slide: number) {
    const slides = WRAPPED_SLIDES.filter(entry => entry.hasData(story.year));
    const numbers = slides.map(entry => entry.slide);
    const index = numbers.indexOf(slide);
    const timeline = useSlideTimeline();
    const screenReader = useScreenReader();
    const pause = useStoryPause(timeline.setRunning);
    const navigation = useSlideNavigation(numbers, slide);

    return {
        entry: slides[index],
        firstSlide: numbers[0],
        index,
        count: slides.length,
        t: timeline.t,
        autoAdvance: !timeline.reduced && !screenReader,
        ...pause,
        ...navigation,
    };
}
