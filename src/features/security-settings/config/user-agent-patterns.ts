export type UserAgentPattern = readonly [RegExp, string];

export const APP_NAME = 'Greyball app';
export const UNKNOWN_DEVICE = 'Unknown device';

export const BROWSER_PATTERNS: UserAgentPattern[] = [
    [/Edg(A|iOS)?\//, 'Edge'],
    [/OPR\/|Opera/, 'Opera'],
    [/Firefox\/|FxiOS\//, 'Firefox'],
    [/Chrome\/|CriOS\//, 'Chrome'],
    [/Safari\//, 'Safari'],
];

export const APP_PATTERNS: UserAgentPattern[] = [
    [/CFNetwork\//, 'iOS'],
    [/okhttp\/|Dalvik\//i, 'Android'],
];

export const SYSTEM_PATTERNS: UserAgentPattern[] = [
    [/iPhone/, 'iPhone'],
    [/iPad/, 'iPad'],
    [/Android/, 'Android'],
    [/CrOS/, 'ChromeOS'],
    [/Macintosh|Mac OS X/, 'Mac'],
    [/Windows/, 'Windows'],
    [/Linux/, 'Linux'],
];
