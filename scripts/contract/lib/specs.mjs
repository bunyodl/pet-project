// Gets the OpenAPI documents, from a saved folder or from the APIs. The
// GET of these two documents is the only request this repo may send to the
// production API. Credentials come only from the environment and are never
// printed, logged or written.
import fs from 'node:fs';
import path from 'node:path';

import { UsageError } from './cli.mjs';

export const SPEC_SOURCES = {
    prod: {
        url: 'https://api.greyball.com/api-spec-json',
        envVar: 'GREYBALL_SWAGGER_PROD_AUTH',
    },
    dev: {
        url: 'https://dev.api.greyball.com/api-spec-json',
        envVar: 'GREYBALL_SWAGGER_DEV_AUTH',
    },
};

/** Thrown when a document cannot be fetched for a reason other than auth. */
export class SpecFetchError extends Error {}

/**
 * @param {{
 *   names: Array<keyof typeof SPEC_SOURCES>,
 *   specsDir?: string,
 *   env?: Record<string, string | undefined>,
 *   fetchImpl?: typeof fetch,
 * }} options
 * @returns {Promise<Record<string, any>>} documents by name
 */
export async function loadSpecs({
    names,
    specsDir,
    env = process.env,
    fetchImpl = fetch,
}) {
    if (specsDir) {
        return Object.fromEntries(
            names.map(name => [name, readSavedSpec(specsDir, name)]),
        );
    }
    // Every variable is checked before the first request is sent.
    for (const name of names) {
        const { envVar } = SPEC_SOURCES[name];
        if (!env[envVar]) {
            throw new UsageError(
                `${envVar} is not set: it must hold the Authorization ` +
                    `header value for the ${name} OpenAPI document ` +
                    '(or pass --specs <dir> to read saved documents)',
            );
        }
    }
    const documents = {};
    // Sequential on purpose: one request at a time to each API.
    for (const name of names) {
        documents[name] = await fetchSpec(name, env, fetchImpl);
    }
    return documents;
}

function readSavedSpec(specsDir, name) {
    const file = path.join(specsDir, `spec.${name}.json`);
    if (!fs.existsSync(file)) {
        throw new UsageError(`${file} does not exist`);
    }
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
        throw new UsageError(`${file} is not valid JSON: ${error.message}`);
    }
}

async function fetchSpec(name, env, fetchImpl) {
    const { url, envVar } = SPEC_SOURCES[name];
    let response;
    try {
        response = await fetchImpl(url, {
            headers: { Authorization: env[envVar] },
        });
    } catch (error) {
        throw new SpecFetchError(
            `${name}: GET ${url} failed: ${error.message}`,
        );
    }
    if (response.status === 401 || response.status === 403) {
        throw new UsageError(
            `${name}: GET ${url} answered ${response.status}: ` +
                `the value of ${envVar} was refused`,
        );
    }
    if (!response.ok) {
        throw new SpecFetchError(
            `${name}: GET ${url} answered ${response.status}`,
        );
    }
    try {
        return await response.json();
    } catch (error) {
        throw new SpecFetchError(
            `${name}: ${url} did not return JSON: ${error.message}`,
        );
    }
}
