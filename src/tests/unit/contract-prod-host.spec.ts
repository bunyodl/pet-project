/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import path from 'node:path';

import { findProductionHostUses } from '../../../scripts/contract/lib/prod-host.mjs';

describe('production API host', () => {
    it('is named only in the allowed locations', () => {
        // On failure: send that request to the dev API instead. Adding a
        // location to ALLOWED_LOCATIONS is the orchestrator's call.
        expect(
            findProductionHostUses(path.resolve(__dirname, '../../..')),
        ).toEqual([]);
    });
});
