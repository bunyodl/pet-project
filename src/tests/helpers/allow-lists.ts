import { read } from './architecture';

export function loadJson<T>(file: string): T {
    return JSON.parse(read(file)) as T;
}

export function listProblems(
    found: string[],
    allowed: string[],
    fix: string,
    listFile: string,
): string[] {
    const added = found
        .filter(file => !allowed.includes(file))
        .map(file => `${file}: ${fix}`);
    const stale = allowed
        .filter(file => !found.includes(file))
        .map(
            file =>
                `${file}: no longer breaks this rule, delete its entry from ${listFile}`,
        );
    return [...added, ...stale];
}

export function countProblems(
    found: Record<string, number>,
    allowed: Record<string, number>,
    fix: string,
    listFile: string,
): string[] {
    const added = Object.entries(found)
        .filter(([file, count]) => count > (allowed[file] ?? 0))
        .map(
            ([file, count]) =>
                `${file}: ${count}, allowed ${allowed[file] ?? 0}: ${fix}`,
        );
    const stale = Object.keys(allowed)
        .filter(file => !(file in found))
        .map(
            file =>
                `${file}: back within the limit, delete its entry from ${listFile}`,
        );
    return [...added, ...stale];
}
