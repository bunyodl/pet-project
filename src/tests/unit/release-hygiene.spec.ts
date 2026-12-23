/**
 * @jest-environment node
 */
/// <reference types="node" />
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { findProductionHostUses } from '../../../scripts/contract/lib/prod-host.mjs';
import { listComments } from '../../../scripts/lib/comment-blocks.mjs';
import { repoRoot } from '../helpers/architecture';

const CODE_FILE = /\.(ts|tsx|js|jsx|mjs|cjs)$/;
const BINARY_FILE = /\.(png|jpe?g|gif|webp|ico|ttf|otf|woff2?|mp4|zip|jar|keystore)$/i;
const SHIPPED_ROOT_FILES = ['app.config.ts'];
const ALLOWED_ENV_FILES = ['.env.example'];

const TASK_ID = /\bGM-\d+/;
const RULINGS_WORD = /\bRULINGS?\b/;
const RULING_ID = /\bR\d{1,3}\b/;
const CONSOLE_LOG = /\bconsole\.log\s*\(/;
const DEBUGGER_STATEMENT = /^\s*debugger\b/;

const SECRET_PATTERNS: Record<string, RegExp> = {
    'private-key': /-----BEGIN[ A-Z0-9_-]{0,100}PRIVATE KEY( BLOCK)?-----/,
    'aws-access-token': /\b(?:A3T[A-Z0-9]|AKIA|ASIA|ABIA|ACCA)[A-Z2-7]{16}\b/,
    'github-token': /\b(?:ghp|gho|ghu|ghs|ghr)_[0-9a-zA-Z]{36}\b/,
    'github-fine-grained-pat': /\bgithub_pat_\w{82}\b/,
    'gitlab-pat': /\bglpat-[\w-]{20}\b/,
    'slack-token': /\bxox[abposr]-[0-9a-zA-Z-]{10,}/,
    'stripe-access-token': /\b(?:sk|rk)_(?:test|live|prod)_[a-zA-Z0-9]{10,99}\b/,
    'gcp-api-key': /\bAIza[\w-]{35}\b/,
    'npm-access-token': /\bnpm_[a-zA-Z0-9]{36}\b/,
    'sentry-org-token': /\bsntrys_eyJ[a-zA-Z0-9=_+/-]{60,}/,
    'sentry-user-token': /\bsntryu_[a-f0-9]{64}\b/,
    jwt: /\beyJ[a-zA-Z0-9_-]{10,}\.eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/,
};

function gitFiles(): string[] {
    return execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], {
        cwd: repoRoot,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
    })
        .split('\0')
        .filter(Boolean)
        .filter(file => fs.existsSync(path.join(repoRoot, file)));
}

const files = gitFiles();
const contents = new Map<string, string>();
function text(file: string): string {
    const known = contents.get(file);
    if (known !== undefined) {
        return known;
    }
    const read = fs.readFileSync(path.join(repoRoot, file), 'utf8');
    contents.set(file, read);
    return read;
}

const isDevFile = (file: string) => file.startsWith('app/dev/') || file.startsWith('src/tests/');

const shippedCode = files.filter(
    file =>
        CODE_FILE.test(file) &&
        (SHIPPED_ROOT_FILES.includes(file) ||
            file.startsWith('app/') ||
            (file.startsWith('src/') && !file.startsWith('src/tests/'))),
);

function linesMatching(list: string[], pattern: RegExp): string[] {
    return list.flatMap(file =>
        text(file)
            .split('\n')
            .flatMap((line, index) => (pattern.test(line) ? [`${file}:${index + 1}`] : [])),
    );
}

interface CommentBlock {
    startLine: number;
    lines: { text: string }[];
}

function rulingIdComments(file: string): string[] {
    const blocks: CommentBlock[] = listComments(file, text(file));
    return blocks
        .filter(block => block.lines.some(line => RULING_ID.test(line.text)))
        .map(block => `${file}:${block.startLine}`);
}

function devImports(file: string): string[] {
    const specifiers = [
        ...text(file).matchAll(/(?:\bfrom|\bimport|\brequire)\s*\(?\s*['"]([^'"]+)['"]/g),
    ].map(match => match[1] ?? '');
    return specifiers
        .map(specifier =>
            specifier.startsWith('.')
                ? path.posix.normalize(path.posix.join(path.posix.dirname(file), specifier))
                : specifier,
        )
        .filter(target => target === 'app/dev' || target.startsWith('app/dev/'))
        .map(target => `${file} imports ${target}`);
}

interface BuildExclusion {
    mock: string;
    feature: string;
    devScreen: boolean;
    devLayout: boolean;
}

const EXCLUSION_PROBE = `
const path = require('node:path');
const config = require(path.resolve('metro.config.js'));
const file = name => path.resolve(name);
const resolveTo = filePath =>
    config.resolver.resolveRequest(
        { originModulePath: file('src/views/home/index.ts'), resolveRequest: () => ({ type: 'sourceFile', filePath }) },
        'probe',
        'ios',
    ).type;
const blocks = name => [config.resolver.blockList ?? []].flat().some(pattern => pattern.test(file(name)));
process.stdout.write(JSON.stringify({
    mock: resolveTo(file('src/shared/api/mock/wrapped/wrapped-data.ts')),
    feature: resolveTo(file('src/features/wrapped/index.ts')),
    devScreen: blocks('app/dev/kit-base.tsx'),
    devLayout: blocks('app/dev/_layout.tsx'),
}));
`;

function buildExclusion(variant: string): BuildExclusion {
    const output = execFileSync(process.execPath, ['-e', EXCLUSION_PROBE], {
        cwd: repoRoot,
        encoding: 'utf8',
        env: { ...process.env, EXPO_PUBLIC_APP_VARIANT: variant, EXPO_NO_DOTENV: '1' },
    });
    return JSON.parse(output) as BuildExclusion;
}

describe('release hygiene: Stage and Production bundles leave out dev-only code', () => {
    it.each(['preview', 'production'])(
        '%s: mock modules are empty, dev screens are left out',
        variant => {
            expect(buildExclusion(variant)).toEqual({
                mock: 'empty',
                feature: 'sourceFile',
                devScreen: true,
                devLayout: false,
            });
        },
    );

    it('development keeps the mock layer and the dev screens', () => {
        expect(buildExclusion('development')).toEqual({
            mock: 'sourceFile',
            feature: 'sourceFile',
            devScreen: false,
            devLayout: false,
        });
    });
});

describe('release hygiene: what ships is clean', () => {
    it('has no console.log in shipped code', () => {
        expect(linesMatching(shippedCode, CONSOLE_LOG)).toEqual([]);
    });

    it('has no debugger statement in shipped code', () => {
        expect(linesMatching(shippedCode, DEBUGGER_STATEMENT)).toEqual([]);
    });

    it('names no ticket id in shipped code', () => {
        expect(linesMatching(shippedCode, TASK_ID)).toEqual([]);
    });

    it('names no ruling id in shipped code', () => {
        expect([
            ...linesMatching(shippedCode, RULINGS_WORD),
            ...shippedCode.flatMap(rulingIdComments),
        ]).toEqual([]);
    });

    it('commits no env file but .env.example', () => {
        const envFiles = files.filter(file => {
            const name = path.posix.basename(file);
            return (
                (name.startsWith('.env') || name.endsWith('.env') || name === 'secrets.env') &&
                !ALLOWED_ENV_FILES.includes(file)
            );
        });
        expect(envFiles).toEqual([]);
    });

    it('commits no secret-looking string', () => {
        const textFiles = files.filter(
            file => !BINARY_FILE.test(file) && file !== 'pnpm-lock.yaml',
        );
        const found = Object.entries(SECRET_PATTERNS).flatMap(([rule, pattern]) =>
            linesMatching(textFiles, pattern).map(at => `${at} ${rule}`),
        );
        expect(found).toEqual([]);
    });

    it('names the production API host only in its allowed places', () => {
        expect(findProductionHostUses(repoRoot)).toEqual([]);
    });

    it('imports app/dev only from dev files', () => {
        expect(
            files.filter(file => CODE_FILE.test(file) && !isDevFile(file)).flatMap(devImports),
        ).toEqual([]);
    });
});
