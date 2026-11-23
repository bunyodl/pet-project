/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import { read, repoRoot } from './architecture';

const skippedFolders = [
    'node_modules',
    '.git',
    'reference',
    'coverage',
    'dist',
    '.expo',
    'web-build',
    '.claude/worktrees',
];

function walkRepo(dir: string, extensions: string[]): string[] {
    return fs
        .readdirSync(path.join(repoRoot, dir), { withFileTypes: true })
        .flatMap(entry => {
            const rel = dir ? `${dir}/${entry.name}` : entry.name;
            if (skippedFolders.includes(rel)) return [];
            if (entry.isDirectory()) return walkRepo(rel, extensions);
            return extensions.some(extension => rel.endsWith(extension))
                ? [rel]
                : [];
        });
}

function installedSkillFolders(): string[] {
    const lock: unknown = JSON.parse(read('skills-lock.json'));
    if (
        typeof lock !== 'object' ||
        lock === null ||
        !('skills' in lock) ||
        typeof lock.skills !== 'object' ||
        lock.skills === null
    ) {
        return [];
    }
    return Object.keys(lock.skills).map(name => `.claude/skills/${name}/`);
}

export function ownMarkdownFiles(): string[] {
    const installed = installedSkillFolders();
    return walkRepo('', ['.md']).filter(
        file => !installed.some(folder => file.startsWith(folder)),
    );
}

export function workflowFiles(): string[] {
    return walkRepo('.github/workflows', ['.yml', '.yaml']);
}

export function lineCount(file: string): number {
    return read(file).replace(/\n$/, '').split('\n').length;
}
