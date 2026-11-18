// Jest environment for `pnpm test:live`: jest-expo's native environment, with
// Node's own fetch kept for the tests. Expo's setup installs `expo/fetch`,
// whose native module is a stub under Jest, so every response comes back empty.
const { TestEnvironment } = require('jest-expo/src/preset/nativeEnvironment');

const nodeFetch = globalThis.fetch;

class LiveEnvironment extends TestEnvironment {
    constructor(config, context) {
        super(config, context);
        // Set here: Jest runs setup files before setup().
        this.global.__nodeFetch = nodeFetch;
    }
}

module.exports = LiveEnvironment;
module.exports.TestEnvironment = LiveEnvironment;
