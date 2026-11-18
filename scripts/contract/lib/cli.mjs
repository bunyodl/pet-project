// Argument parsing and output shared by the two contract commands.
import path from 'node:path';
import { parseArgs } from 'node:util';

export const EXIT_FAILED = 1;
export const EXIT_USAGE = 2;

/** A usage or credentials problem: the command exits 2. */
export class UsageError extends Error {}

const OPTIONS = {
    specs: { type: 'string' },
    fixtures: { type: 'string' },
    flat: { type: 'boolean', default: false },
    'skip-backend-branches': { type: 'boolean', default: false },
};

/**
 * Parses the options a command accepts; anything else is a UsageError.
 * Folder options are resolved, so both slash styles work on Windows.
 * @param {string[]} argv
 * @param {string[]} accepted option names
 */
export function parseContractArgs(argv, accepted) {
    const options = Object.fromEntries(
        accepted.map(name => [name, OPTIONS[name]]),
    );
    let values;
    try {
        ({ values } = parseArgs({
            args: argv.filter(arg => arg !== '--'),
            options,
            strict: true,
            allowPositionals: false,
        }));
    } catch (error) {
        throw new UsageError(error.message);
    }
    return {
        specsDir: values.specs ? path.resolve(values.specs) : undefined,
        fixturesDir: values.fixtures
            ? path.resolve(values.fixtures)
            : undefined,
        flat: values.flat === true,
        skipBackendBranches: values['skip-backend-branches'] === true,
    };
}

/**
 * @typedef {'ok' | 'FAILED' | 'warning'} StepStatus
 * @typedef {{ name: string, status: StepStatus, details: string[] }} StepResult
 */

/** @param {StepResult} result */
export function formatStep({ name, status, details }) {
    return [`${name}: ${status}`, ...details.map(line => `    ${line}`)].join(
        '\n',
    );
}

/** The worst of several statuses: FAILED, then warning, then ok. */
export function worstStatus(statuses) {
    if (statuses.includes('FAILED')) {
        return 'FAILED';
    }
    return statuses.includes('warning') ? 'warning' : 'ok';
}
