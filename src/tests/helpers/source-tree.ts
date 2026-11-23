/// <reference types="node" />
import { read, walk } from './architecture';

export const SEGMENTS = ['api', 'model', 'ui', 'lib', 'config', 'types'];
const SLICE_LAYERS = ['entities', 'features', 'widgets', 'views'];

export const sourceFiles = [...walk('src'), ...walk('app')];

export function lineCount(file: string): number {
    const text = read(file);
    const lines = text.split('\n').length;
    return text.endsWith('\n') ? lines - 1 : lines;
}

function childNames(dir: string, files: string[]): string[] {
    const prefix = `${dir}/`;
    const names = files
        .filter(file => file.startsWith(prefix))
        .map(file => file.slice(prefix.length).split('/')[0] ?? '');
    return [...new Set(names)];
}

function isGroupingFolder(dir: string, files: string[]): boolean {
    const hasIndex =
        files.includes(`${dir}/index.ts`) || files.includes(`${dir}/index.tsx`);
    const prefix = `${dir}/`;
    const direct = files.filter(
        file =>
            file.startsWith(prefix) && !file.slice(prefix.length).includes('/'),
    );
    const names = childNames(dir, files);
    return (
        !hasIndex &&
        direct.length === 0 &&
        names.every(name => !SEGMENTS.includes(name))
    );
}

function collectSlices(dir: string, files: string[]): string[] {
    return childNames(dir, files)
        .map(name => `${dir}/${name}`)
        .filter(child => files.some(file => file.startsWith(`${child}/`)))
        .flatMap(child =>
            isGroupingFolder(child, files)
                ? collectSlices(child, files)
                : [child],
        );
}

export function findSliceRoots(files: string[]): string[] {
    return SLICE_LAYERS.flatMap(layer => collectSlices(`src/${layer}`, files));
}

export function sliceOf(file: string, roots: string[]): string | undefined {
    return roots.find(root => file.startsWith(`${root}/`));
}
