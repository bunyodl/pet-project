// Finds every place the production API host is named outside the allowed
// locations, so no code, test or script can start sending requests to it.
// Adding a location to ALLOWED_LOCATIONS is the orchestrator's call.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const ALLOWED_LOCATIONS = [
    'eas.json',
    'src/shared/config/parse-env.ts',
    'src/tests/unit/env.spec.ts',
    'src/tests/unit/eas-config.spec.ts',
    'scripts/contract/**',
    'src/tests/unit/contract-*.spec.ts',
    'src/shared/api/generated/**',
];

const SCANNED_FOLDERS = ['app', 'src', 'scripts'];
const SCANNED_FILES = ['app.json', 'app.config.ts', 'eas.json'];
const BINARY = /\.(png|jpe?g|gif|webp|ico|ttf|otf|woff2?|mp4|zip)$/i;

// Not preceded by a letter, digit, dot or hyphen, so dev.api… and
// stage.api… do not match.
const PRODUCTION_HOST = /(?<![A-Za-z0-9.-])api\.greyball\.com/;

const globToRegExp = glob =>
    new RegExp(
        `^${glob
            .split(/(\*\*|\*)/)
            .map(part => {
                if (part === '**') {
                    return '.*';
                }
                if (part === '*') {
                    return '[^/]*';
                }
                return part.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
            })
            .join('')}$`,
    );

const ALLOWED = ALLOWED_LOCATIONS.map(globToRegExp);

/** @param {string} file a path relative to the repo root, with `/` */
export const isAllowedLocation = file => ALLOWED.some(re => re.test(file));

const isScanned = file =>
    SCANNED_FILES.includes(file) ||
    SCANNED_FOLDERS.some(folder => file.startsWith(`${folder}/`));

// Tracked files plus new ones git does not ignore, so a file is caught
// before its first commit.
function listGitFiles(rootDir) {
    const output = execFileSync(
        'git',
        ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
        { cwd: rootDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    );
    return output.split('\0').filter(Boolean);
}

function walkFiles(rootDir) {
    const files = [];
    const visit = relative => {
        const absolute = path.join(rootDir, relative);
        if (!fs.existsSync(absolute)) {
            return;
        }
        if (!fs.statSync(absolute).isDirectory()) {
            files.push(relative.split(path.sep).join('/'));
            return;
        }
        for (const name of fs.readdirSync(absolute)) {
            if (name !== 'node_modules') {
                visit(path.join(relative, name));
            }
        }
    };
    [...SCANNED_FOLDERS, ...SCANNED_FILES].forEach(visit);
    return files;
}

function isGitRepoRoot(rootDir) {
    try {
        const top = execFileSync('git', ['rev-parse', '--show-toplevel'], {
            cwd: rootDir,
            encoding: 'utf8',
            stdio: ['ignore', 'pipe', 'ignore'],
        }).trim();
        return path.relative(top, rootDir) === '';
    } catch {
        return false;
    }
}

/**
 * @param {string} rootDir the repo root
 * @returns {Array<{ file: string, line: number }>}
 */
export function findProductionHostUses(rootDir) {
    const files = isGitRepoRoot(rootDir)
        ? listGitFiles(rootDir)
        : walkFiles(rootDir);
    const uses = [];
    for (const file of files.sort()) {
        if (!isScanned(file) || isAllowedLocation(file) || BINARY.test(file)) {
            continue;
        }
        const absolute = path.join(rootDir, file);
        // A file deleted but not yet staged is still listed by git.
        if (!fs.existsSync(absolute)) {
            continue;
        }
        fs.readFileSync(absolute, 'utf8')
            .split('\n')
            .forEach((text, index) => {
                if (PRODUCTION_HOST.test(text)) {
                    uses.push({ file, line: index + 1 });
                }
            });
    }
    return uses;
}
