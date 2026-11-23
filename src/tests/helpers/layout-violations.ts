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

const KEBAB_FILE =
    /^[a-z0-9]+(-[a-z0-9]+)*(\.(api|contract|type|schema|spec))?\.tsx?$/;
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
    'type-only':
        'a .type.ts file declares types only: move values to config/ or lib/',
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

function inPlace(
    file: string,
    roots: string[],
): { root?: string; rel: string } {
    const root = sliceOf(file, roots);
    return { root, rel: root ? slicePath(file, root) : file };
}

function hookLocationOk(file: string, rel: string, inSlice: boolean) {
    if (file.startsWith('src/shared/hooks/')) return true;
    return inSlice && rel.startsWith('model/hooks/');
}

export function findLayoutViolations(): Found {
    const files = sourceFiles.filter(file => !file.endsWith('.d.ts'));
    const roots = findSliceRoots(files);
    const found = Object.fromEntries(
        Object.keys(LAYOUT_FIXES).map(rule => [rule, new Set<string>()]),
    ) as Record<LayoutRule, Set<string>>;
    for (const file of files) {
        const { root, rel } = inPlace(file, roots);
        const name = baseName(file);
        const text = read(file);
        const isTest = file.startsWith('src/tests/');
        if (root) {
            for (const entry of segmentEntries(file, root)) {
                found.segment.add(entry);
            }
        }
        const sharedEntry = /^src\/shared\/([^/]+)/.exec(file)?.[1];
        if (sharedEntry && !SHARED_TOP_LEVEL.includes(sharedEntry)) {
            found['shared-top-level'].add(`src/shared/${sharedEntry}`);
        }
        const isHookFile = /^use-/.test(name) && !isSpec(file);
        if (
            isHookFile &&
            !isTest &&
            !file.startsWith('app/') &&
            !hookLocationOk(file, rel, root !== undefined)
        ) {
            found['hook-location'].add(file);
        }
        const inLib = root
            ? rel.startsWith('lib/')
            : file.startsWith('src/shared/lib/');
        if (inLib && name.endsWith('.tsx')) found['lib-tsx'].add(file);
        if (inLib && !isHookFile && importsHook(text)) {
            found['lib-hook-import'].add(file);
        }
        const isTypeFile =
            /\.type\.tsx?$/.test(name) || /^model\/types(\/|\.ts)/.test(rel);
        if (root && isTypeFile && !rel.startsWith('types/')) {
            found['type-location'].add(file);
        }
        if (
            /\.contract\.ts$/.test(name) &&
            !/(^|\/)api\/contracts\//.test(rel)
        ) {
            found['contract-location'].add(file);
        }
        const nameChecked =
            file.startsWith('src/') && !NAME_EXEMPT.some(re => re.test(file));
        if (nameChecked) {
            const folders = file.split('/').slice(1, -1);
            if (
                !KEBAB_FILE.test(name) ||
                !folders.every(f => KEBAB_FOLDER.test(f))
            ) {
                found['name-case'].add(file);
            }
        }
        if (
            isHookFile &&
            !/export\s+(async\s+)?(function|const)\s+use[A-Z]/.test(text)
        ) {
            found['hook-export'].add(file);
        }
        if (
            /\.type\.ts$/.test(name) &&
            /^export\s+(declare\s+)?(const|let|var|function|class|enum)\b/m.test(
                text,
            )
        ) {
            found['type-only'].add(file);
        }
    }
    return Object.fromEntries(
        Object.entries(found).map(([rule, set]) => [rule, [...set].sort()]),
    ) as Found;
}
