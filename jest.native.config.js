const base = require('./jest.config');

/** @type {import('jest').Config} */
module.exports = {
    ...base,
    setupFilesAfterEnv: [
        ...base.setupFilesAfterEnv,
        '<rootDir>/src/tests/native/native-css-setup.ts',
    ],
    testMatch: ['<rootDir>/src/tests/native/**/*.spec.tsx'],
    testPathIgnorePatterns: ['/node_modules/'],
    testTimeout: 60000,
};
