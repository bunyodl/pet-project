// Checks that the backend's main and develop branches share one source tree,
// which is what makes dev's server a stand-in for production's. Read-only
// GitHub calls through `gh`.
import { execFile } from 'node:child_process';

export const BACKEND_REPO = 'GreyballInc/greyball-api';
export const COMPARED_BRANCHES = ['main', 'develop'];
export const INFO_BRANCHES = ['release'];

/**
 * @typedef {(args: string[]) => Promise<{ code: number, stdout: string,
 *   stderr: string }>} GhRunner
 */

/** Runs `gh` without a shell; a missing binary comes back as code -1. */
export const runGh = args =>
    new Promise(resolve => {
        execFile('gh', args, { windowsHide: true }, (error, stdout, stderr) => {
            if (error && error.code === 'ENOENT') {
                resolve({
                    code: -1,
                    stdout: '',
                    stderr: 'gh is not installed',
                });
                return;
            }
            let code = 0;
            if (error) {
                code = typeof error.code === 'number' ? error.code : 1;
            }
            resolve({ code, stdout: String(stdout), stderr: String(stderr) });
        });
    });

/**
 * The tree SHA of each branch's head commit, or why it could not be read.
 * @param {GhRunner} gh
 * @param {string[]} [branches]
 * @returns {Promise<Record<string, { sha?: string, error?: string }>>}
 */
export async function readBranchTrees(
    gh,
    branches = [...COMPARED_BRANCHES, ...INFO_BRANCHES],
) {
    const trees = {};
    for (const branch of branches) {
        const { code, stdout, stderr } = await gh([
            'api',
            `repos/${BACKEND_REPO}/branches/${branch}`,
            '--jq',
            '.commit.commit.tree.sha',
        ]);
        const sha = stdout.trim();
        trees[branch] =
            code === 0 && /^[0-9a-f]{40}$/.test(sha)
                ? { sha }
                : {
                      error:
                          stderr.trim() ||
                          `gh exited ${code} with ${JSON.stringify(sha)}`,
                  };
    }
    return trees;
}

/**
 * main and develop must have the same tree; other branches are printed as
 * information. A value is a SHA or `{ sha?, error? }`.
 * @param {Record<string, string | { sha?: string, error?: string }>} trees
 * @returns {{ status: 'ok' | 'FAILED', details: string[] }}
 */
export function compareBranchTrees(trees) {
    const entries = Object.entries(trees).map(([branch, value]) => [
        branch,
        typeof value === 'string' ? { sha: value } : value,
    ]);
    const details = entries.map(([branch, { sha, error }]) =>
        sha
            ? `${branch}: tree ${sha}`
            : `${branch}: could not be read: ${error}`,
    );
    const compared = COMPARED_BRANCHES.map(
        branch => entries.find(([name]) => name === branch)?.[1],
    );
    if (compared.some(tree => !tree?.sha)) {
        details.push(
            `could not compare ${COMPARED_BRANCHES.join(' and ')} ` +
                '(is gh installed and signed in?)',
        );
        return { status: 'FAILED', details };
    }
    if (new Set(compared.map(tree => tree?.sha)).size > 1) {
        details.push(
            `${COMPARED_BRANCHES.join(' and ')} no longer share one source ` +
                "tree: dev's server may not behave as production's",
        );
        return { status: 'FAILED', details };
    }
    return { status: 'ok', details };
}
