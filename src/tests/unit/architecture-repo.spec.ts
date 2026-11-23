/**
 * @jest-environment node
 */
/// <reference types="node" />
import { read } from '../helpers/architecture';
import {
    lineCount,
    ownMarkdownFiles,
    workflowFiles,
} from '../helpers/repo-files';

const rangeExceptions = ['expo', 'typescript', '@types/react'];
const maxMarkdownLines = 120;
const longMarkdownAllowed = [
    '.claude/skills/port-from-web/references/expo/false-friends.md',
];
const maxLongLineLength = 300;
const claudeLongLinesAllowed = 16;
const exactVersion = /^\d+\.\d+\.\d+(-[\w.]+)?$/;
const pinnedAction = /^[\w.-]+\/[\w.-]+(\/[\w./-]+)?@[0-9a-f]{40}$/;

interface Manifest {
    dependencies?: Record<string, string>;
    devDependencies?: Record<string, string>;
}

function dependencyVersions(): Record<string, string> {
    const manifest: Manifest = JSON.parse(read('package.json'));
    return { ...manifest.dependencies, ...manifest.devDependencies };
}

function expoManagedNames(): string[] {
    const managed: Record<string, string> = JSON.parse(
        read('node_modules/expo/bundledNativeModules.json'),
    );
    return Object.keys(managed);
}

describe('architecture repo dependencies', () => {
    const versions = dependencyVersions();
    const managed = expoManagedNames();

    it('pins every dependency to an exact version', () => {
        const offenders = Object.entries(versions)
            .filter(([, version]) => !exactVersion.test(version))
            .filter(([name]) => !managed.includes(name))
            .filter(([name]) => !rangeExceptions.includes(name))
            .map(
                ([name, version]) =>
                    `${name}@${version}: pin exact; Expo-managed packages keep Expo's own range`,
            );
        expect(offenders).toEqual([]);
    });

    it('lists no range exception that is now an exact version', () => {
        const stale = rangeExceptions
            .filter(name => exactVersion.test(versions[name] ?? ''))
            .map(name => `${name}: remove it from rangeExceptions`);
        expect(stale).toEqual([]);
    });
});

describe('architecture repo workflows', () => {
    it('pins every action to a full commit SHA', () => {
        const offenders = workflowFiles().flatMap(file =>
            read(file)
                .split('\n')
                .map(line => /^\s*(?:-\s*)?uses:\s*(\S+)/.exec(line)?.[1])
                .filter((action): action is string => action !== undefined)
                .filter(action => !action.startsWith('./'))
                .filter(action => !pinnedAction.test(action))
                .map(
                    action =>
                        `${file}: ${action}: pin to the full commit SHA of the newest stable release`,
                ),
        );
        expect(offenders).toEqual([]);
    });
});

describe('architecture repo markdown', () => {
    const files = ownMarkdownFiles();
    const tooLong = files.filter(file => lineCount(file) > maxMarkdownLines);

    it('keeps every own markdown file within the line limit', () => {
        const offenders = tooLong
            .filter(file => !longMarkdownAllowed.includes(file))
            .map(
                file =>
                    `${file}: ${lineCount(file)} lines; split it, one job per file, at most ${maxMarkdownLines}`,
            );
        expect(offenders).toEqual([]);
    });

    it('lists no markdown file that is now short enough or gone', () => {
        const stale = longMarkdownAllowed
            .filter(file => !tooLong.includes(file))
            .map(file => `${file}: remove it from longMarkdownAllowed`);
        expect(stale).toEqual([]);
    });

    const longLines = read('CLAUDE.md')
        .split('\n')
        .filter(line => line.length > maxLongLineLength).length;

    it('keeps CLAUDE.md lines short, shrink only', () => {
        const offenders =
            longLines > claudeLongLinesAllowed
                ? [
                      `CLAUDE.md: ${longLines} lines over ${maxLongLineLength} characters, ${claudeLongLinesAllowed} allowed; split the long lines`,
                  ]
                : [];
        expect(offenders).toEqual([]);
    });

    it('lowers claudeLongLinesAllowed when CLAUDE.md gets shorter lines', () => {
        const stale =
            longLines < claudeLongLinesAllowed
                ? [`set claudeLongLinesAllowed to ${longLines}`]
                : [];
        expect(stale).toEqual([]);
    });
});
