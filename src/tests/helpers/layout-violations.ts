/// <reference types="node" />
import { read } from './architecture';
import { findSliceRoots, SEGMENTS, sliceOf, sourceFiles } from './source-tree';

export const SHARED_TOP_LEVEL = [
    'api',
    'config',
    'hooks',
    'lib',
    'schemas',
    'types',
    'ui',
    'assets',
];

const KEBAB_FILE = /^[a-z0-9]+(-[a-z0-9]+)*(\.(api|contract|type|schema|spec))?\.tsx?$/;
const KEBAB_FOLDER = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const NAME_EXEMPT = [
    /\.d\.ts$/,
    /^src\/tests\/jest\.setup[\w-]*\.ts$/,
    /^src\/tests\/live\/[\w-]+\.live\.ts$/,
];

const isSpec = (file: string) => /\.spec\.tsx?$/.test(file);
const baseName = (file: string) => file.split('/').pop() ?? file;
const importsHook = (text: string) =>
    [...text.matchAll(/^import\s+(?!type\b)([^;]*?)from\s+'([^']+)'/gms)].some(
        ([, bindings = '', module = '']) =>
            /\buse[A-Z]/.test(bindings) || baseName(module).startsWith('use-'),
    );

export type LayoutRule =
    | 'segment'
    | 'shared-top-level'
    | 'hook-location'
    | 'lib-tsx'
    | 'lib-hook-import'
    | 'type-location'
    | 'contract-location'
    | 'name-case'
    | 'hook-export'
    | 'type-only';

export const LAYOUT_FIXES: Record<LayoutRule, string> = {
    segment:
        'a slice top level holds only api, model, ui, lib, config, types and index.ts: move it into the segment for its job',
    'shared-top-level': `shared holds only ${SHARED_TOP_LEVEL.join(', ')}: split the folder by job into api/ and lib/<job>/`,
    'hook-location':
        'a hook file lives in model/hooks/ of its slice (src/shared/hooks/ when app-wide): move it there',
    'lib-tsx': 'lib/ is pure functions only: move the component to ui/',
    'lib-hook-import':
        'lib/ calls no hook: move the file to model/hooks/ or pass the value in as an argument',
    'type-location':
        'types live in types/ of the slice: move the file there (contract types stay in api/contracts/)',
    'contract-location':
        'a contract type lives in api/contracts/ of its slice: move the file there',
    'name-case':
        'rename to kebab-case with an optional .api/.contract/.type/.schema/.spec suffix (get-event.api.ts)',
    'hook-export':
        'a use-* file exports a hook named use...: rename the file or move the non-hook code out',
    'type-only': 'a .type.ts file declares types only: move values to config/ or lib/',
};

type Found = Record<LayoutRule, string[]>;

function slicePath(file: string, root: string): string {
    return file.slice(root.length + 1);
}

function segmentEntries(file: string, root: string): string[] {
    const [entry = ''] = slicePath(file, root).split('/');
    const allowed = [...SEGMENTS, 'index.ts', 'index.tsx'];
    return allowed.includes(entry) ? [] : [`${root}/${entry}`];
}

function inPlace(file: string, roots: string[]): { root?: string; rel: string } {
    const root = sliceOf(file, roots);
    return { root, rel: root ? slicePath(file, root) : file };
}

function hookLocationOk(file: string, rel: string, inSlice: boolean) {
    if (file.startsWith('src/shared/hooks/')) {
        return true;
    }
    return inSlice && rel.startsWith('model/hooks/');
}

interface FileFacts {
    file: string;
    root?: string;
    rel: string;
    name: string;
    text: string;
    isHookFile: boolean;
    inLib: boolean;
}

function factsOf(file: string, roots: string[]): FileFacts {
    const { root, rel } = inPlace(file, roots);
    const name = baseName(file);
    return {
        file,
        root,
        rel,
        name,
        text: read(file),
        isHookFile: /^use-/.test(name) && !isSpec(file),
        inLib: root ? rel.startsWith('lib/') : file.startsWith('src/shared/lib/'),
    };
}

function nameCaseBroken({ file, name }: FileFacts): boolean {
    if (!file.startsWith('src/') || NAME_EXEMPT.some(re => re.test(file))) {
        return false;
    }
    const folders = file.split('/').slice(1, -1);
    return !KEBAB_FILE.test(name) || !folders.every(folder => KEBAB_FOLDER.test(folder));
}

const FILE_RULES: Array<[LayoutRule, (facts: FileFacts) => boolean]> = [
    [
        'hook-location',
        ({ file, rel, root, isHookFile }) =>
            isHookFile &&
            !file.startsWith('src/tests/') &&
            !file.startsWith('app/') &&
            !hookLocationOk(file, rel, root !== undefined),
    ],
    ['lib-tsx', ({ inLib, name }) => inLib && name.endsWith('.tsx')],
    ['lib-hook-import', ({ inLib, isHookFile, text }) => inLib && !isHookFile && importsHook(text)],
    [
        'type-location',
        ({ root, rel, name }) =>
            root !== undefined &&
            (/\.type\.tsx?$/.test(name) || /^model\/types(\/|\.ts)/.test(rel)) &&
            !rel.startsWith('types/'),
    ],
    [
        'contract-location',
        ({ name, rel }) => /\.contract\.ts$/.test(name) && !/(^|\/)api\/contracts\//.test(rel),
    ],
    ['name-case', nameCaseBroken],
    [
        'hook-export',
        ({ isHookFile, text }) =>
            isHookFile && !/export\s+(async\s+)?(function|const)\s+use[A-Z]/.test(text),
    ],
    [
        'type-only',
        ({ name, text }) =>
            /\.type\.ts$/.test(name) &&
            /^export\s+(declare\s+)?(const|let|var|function|class|enum)\b/m.test(text),
    ],
];

function folderEntries({ file, root }: FileFacts): Array<[LayoutRule, string]> {
    const entries: Array<[LayoutRule, string]> = root
        ? segmentEntries(file, root).map(entry => ['segment', entry])
        : [];
    const sharedEntry = /^src\/shared\/([^/]+)/.exec(file)?.[1];
    if (sharedEntry && !SHARED_TOP_LEVEL.includes(sharedEntry)) {
        entries.push(['shared-top-level', `src/shared/${sharedEntry}`]);
    }
    return entries;
}

export function findLayoutViolations(): Found {
    const files = sourceFiles.filter(file => !file.endsWith('.d.ts'));
    const roots = findSliceRoots(files);
    const found = Object.fromEntries(
        Object.keys(LAYOUT_FIXES).map(rule => [rule, new Set<string>()]),
    ) as Record<LayoutRule, Set<string>>;
    for (const file of files) {
        const facts = factsOf(file, roots);
        for (const [rule, entry] of folderEntries(facts)) {
            found[rule].add(entry);
        }
        for (const [rule, breaks] of FILE_RULES) {
            if (breaks(facts)) {
                found[rule].add(file);
            }
        }
    }
    return Object.fromEntries(
        Object.entries(found).map(([rule, set]) => [rule, [...set].sort()]),
    ) as Found;
}
