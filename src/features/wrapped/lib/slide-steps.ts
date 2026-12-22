import type { SlideStep } from '../types/wrapped-slide.type';

export function nextStep(slides: number[], current: number): SlideStep {
    const next = slides.find(slide => slide > current);
    return next === undefined ? { to: 'share' } : { to: 'slide', slide: next };
}

export function previousStep(slides: number[], current: number): SlideStep {
    const previous = slides.findLast(slide => slide < current);
    return previous === undefined
        ? { to: 'invite' }
        : { to: 'slide', slide: previous };
}

export function hardwareBackStep(slides: number[], current: number): SlideStep {
    const step = previousStep(slides, current);
    return step.to === 'invite' ? { to: 'close' } : step;
}
