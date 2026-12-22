import type { ScreenName } from './events';

function isRouteGroup(segment: string): boolean {
    return segment.startsWith('(') && segment.endsWith(')');
}

export function toScreenName(segments: readonly string[]): ScreenName {
    return `/${segments.filter(segment => !isRouteGroup(segment)).join('/')}`;
}
