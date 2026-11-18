/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    classifyDifference,
    diffSpecs,
} from '../../../scripts/contract/lib/diff-specs.mjs';
import { validateFixtures } from '../../../scripts/contract/lib/fixtures.mjs';
import { findProductionHostUses } from '../../../scripts/contract/lib/prod-host.mjs';

const EVENTS_PATH = '/api/v1/events';
const operations = [
    { name: 'get-events', entity: 'event', method: 'get', path: EVENTS_PATH },
];

// GET /events returns an EventList of Events; Event.parent refers back to
// Event, so the diff's reference-cycle guard is exercised too.
function makeSpec() {
    return {
        openapi: '3.0.0',
        paths: {
            [EVENTS_PATH]: {
                get: {
                    responses: {
                        '200': {
                            content: {
                                'application/json': {
                                    schema: {
                                        $ref: '#/components/schemas/EventList',
                                    },
                                },
                            },
                        },
                    },
                },
            },
        },
        components: {
            schemas: {
                EventList: {
                    type: 'object',
                    properties: {
                        events: {
                            type: 'array',
                            items: { $ref: '#/components/schemas/Event' },
                        },
                    },
                },
                Event: {
                    type: 'object',
                    properties: {
                        id: { type: 'number' },
                        venue: {
                            type: 'object',
                            properties: { capacity: { type: 'number' } },
                        },
                        parent: { $ref: '#/components/schemas/Event' },
                    },
                },
            },
        },
    };
}

const failures = (dev: ReturnType<typeof makeSpec>) =>
    diffSpecs(makeSpec(), dev, operations).differences.filter(
        difference => classifyDifference(difference).severity === 'failed',
    );

describe('prod-vs-dev', () => {
    it('passes identical documents', () => {
        expect(
            diffSpecs(makeSpec(), makeSpec(), operations).differences,
        ).toEqual([]);
    });

    it('fails a nested field whose type changed', () => {
        const dev = makeSpec();
        dev.components.schemas.Event.properties.venue.properties.capacity.type =
            'string';

        expect(failures(dev)).toEqual([
            expect.objectContaining({ a: 'number', b: 'string' }),
        ]);
    });

    it('fails an operation removed on one side', () => {
        const dev = makeSpec();
        delete (dev.paths as Record<string, unknown>)[EVENTS_PATH];

        expect(failures(dev)).toEqual([
            expect.objectContaining({ path: `GET ${EVENTS_PATH}` }),
        ]);
    });
});

let dir: string;

beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'contract-check-'));
});

afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
});

const write = (relative: string, text: string) => {
    const file = path.join(dir, relative);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, text);
};

describe('responses', () => {
    it('fails a recorded response that breaks the production schema', () => {
        write(
            'event/get-events/extra-field.json',
            JSON.stringify({
                code: 200,
                message: 'Success.',
                data: { events: [{ id: 1, posterUri: 'x' }] },
                timestamp: 1795023213924,
            }),
        );

        const result = validateFixtures({
            spec: makeSpec(),
            operations,
            fixturesDir: dir,
            knownGaps: [],
        });

        expect(result.status).toBe('FAILED');
        expect(result.unknown).toEqual([
            expect.objectContaining({
                path: '/events/*/posterUri',
                kind: 'undocumented-field',
            }),
        ]);
    });
});

describe('prod-host', () => {
    it('finds the production host only outside the allowed files', () => {
        write(
            'src/shared/bad.ts',
            "const dev = 'https://dev.api.greyball.com/x';\n" +
                "const prod = 'https://api.greyball.com/x';\n",
        );
        write('scripts/contract/check.mjs', "'https://api.greyball.com'\n");

        expect(findProductionHostUses(dir)).toEqual([
            { file: 'src/shared/bad.ts', line: 2 },
        ]);
    });
});
