/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

export const repoRoot = path.resolve(__dirname, '../../..');

export function walk(dir: string): string[] {
    return fs
        .readdirSync(path.join(repoRoot, dir), { withFileTypes: true })
        .flatMap(entry => {
            const rel = `${dir}/${entry.name}`;
            if (entry.isDirectory()) return walk(rel);
            return /\.(ts|tsx)$/.test(entry.name) ? [rel] : [];
        });
}

export function read(file: string): string {
    return fs.readFileSync(path.join(repoRoot, file), 'utf8');
}

export function newViolations(
    found: string[],
    allowed: string[],
    fix: string,
): string[] {
    return found
        .filter(item => !allowed.includes(item))
        .map(item => `${item}: ${fix}`);
}

export function staleEntries(found: string[], allowed: string[]): string[] {
    return allowed.filter(item => !found.includes(item));
}

export function loadAllowList(file: string): string[] {
    const list: unknown = JSON.parse(read(file));
    if (!Array.isArray(list) || !list.every(item => typeof item === 'string')) {
        throw new Error(`${file} must be a JSON array of strings`);
    }
    return list;
}
