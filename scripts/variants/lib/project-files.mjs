import fs from 'node:fs';
import path from 'node:path';

import { productionHostProblems } from './variant-table.mjs';

export function parseEnvText(text) {
    const entries = text
        .split(/\r?\n/)
        .map(line => /^([A-Z0-9_]+)=(.*)$/.exec(line.trim()))
        .filter(match => match !== null)
        .map(match => [match[1], match[2]]);
    return Object.fromEntries(entries);
}

export const readEnvExample = root =>
    parseEnvText(fs.readFileSync(path.join(root, '.env.example'), 'utf8'));

// Checks that span variants: the production host's one allowed place, and .env.example carrying the Dev values.
export function sharedProblems({
    productionApiUrl,
    productionHostUses,
    envExample,
    expectedDevelopment,
}) {
    const problems = [...productionHostProblems(productionApiUrl)];
    for (const { file, line } of productionHostUses) {
        problems.push(
            `production API host named outside its allowed places: ${file}:${line}`,
        );
    }
    const devValues = {
        EXPO_PUBLIC_API_URL: expectedDevelopment.apiUrl,
        EXPO_PUBLIC_WEB_ORIGIN: expectedDevelopment.webOrigin,
        EXPO_PUBLIC_APP_VARIANT: 'development',
    };
    for (const [name, value] of Object.entries(devValues)) {
        if (envExample[name] !== value) {
            problems.push(
                `.env.example ${name}: expected ${value}, got ${envExample[name]}`,
            );
        }
    }
    return problems;
}
