import { WRAPPED_WINDOW } from '../config/wrapped-window';

export function isInWindow(now: number): boolean {
    return now >= WRAPPED_WINDOW.opensAt && now < WRAPPED_WINDOW.closesAt;
}
