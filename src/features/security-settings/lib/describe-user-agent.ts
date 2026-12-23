import {
    APP_NAME,
    APP_PATTERNS,
    BROWSER_PATTERNS,
    SYSTEM_PATTERNS,
    UNKNOWN_DEVICE,
    type UserAgentPattern,
} from '@/features/security-settings/config/user-agent-patterns';

import { NEUTRAL_USER_AGENT } from '@/shared/config/user-agent';

function match(userAgent: string, patterns: UserAgentPattern[]): string | undefined {
    return patterns.find(([pattern]) => pattern.test(userAgent))?.[1];
}

export function describeUserAgent(userAgent: string | null): string {
    if (!userAgent) {
        return UNKNOWN_DEVICE;
    }
    if (userAgent === NEUTRAL_USER_AGENT) {
        return APP_NAME;
    }
    const appSystem = match(userAgent, APP_PATTERNS);
    if (appSystem) {
        return `${APP_NAME} on ${appSystem}`;
    }
    const browser = match(userAgent, BROWSER_PATTERNS);
    const system = match(userAgent, SYSTEM_PATTERNS);
    if (browser && system) {
        return `${browser} on ${system}`;
    }
    return system ?? browser ?? userAgent;
}
