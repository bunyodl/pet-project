// What one variant ships from the feature registry (`featureFlags` in src/shared/config/feature-flags/registry.ts).
export function flagsFor(variant, registry) {
    const enabled = [];
    const mock = [];
    const off = [];
    for (const [name, sources] of Object.entries(registry)) {
        const source = sources[variant];
        if (source === undefined) {
            throw new Error(`feature ${name} has no source for ${variant}`);
        }
        if (source === 'off') {
            off.push(name);
        } else {
            enabled.push(name);
        }
        if (source === 'mock') {
            mock.push(name);
        }
    }
    return { enabled, mock, off };
}

export function flagProblems(variant, flags) {
    if (variant === 'development' || flags.mock.length === 0) {
        return [];
    }
    return [`${variant} ships mock sources: ${flags.mock.join(', ')}`];
}
