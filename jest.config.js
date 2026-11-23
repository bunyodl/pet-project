const expoPreset = require('jest-expo/jest-preset');

// The preset transforms .js/.ts(x) with babel-jest; the repo scripts under
// scripts/ are .mjs, so reuse the same transformer for them.
const babelTransform = expoPreset.transform['\\.[jt]sx?$'];

// Expo's list for SDK 58 plus this app's packages that ship untranspiled
// ESM or TypeScript for React Native. `.pnpm` only matters for pnpm's
// isolated layout; this repo is hoisted, so it is kept for safety only.
const transpiledPackages = [
    '.pnpm',
    'react-native',
    '@react-native',
    '@react-native-community',
    'expo',
    '@expo',
    '@expo-google-fonts',
    'react-navigation',
    '@react-navigation',
    '@sentry/react-native',
    'native-base',
    'standard-navigation',
    '@rn-primitives',
    '@shopify/flash-list',
    'country-emoji',
    'lucide-react-native',
    'sonner-native',
    'uniwind',
];

/** @type {import('jest').Config} */
const config = {
    preset: 'jest-expo',
    clearMocks: true,
    // Reanimated 4 needs its resolver, or importing it loads native worklets.
    resolver: 'react-native-reanimated/jest/resolver',
    setupFiles: ['<rootDir>/src/tests/jest.setup.ts'],
    setupFilesAfterEnv: ['<rootDir>/src/tests/jest.setup-after-env.ts'],
    roots: ['<rootDir>/src'],
    testMatch: [
        '<rootDir>/src/tests/**/*.spec.ts',
        '<rootDir>/src/tests/**/*.spec.tsx',
    ],
    // The native render check has its own config (jest.native.config.js).
    testPathIgnorePatterns: ['/node_modules/', '<rootDir>/src/tests/native/'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '\\.css$': '<rootDir>/src/tests/mocks/style-mock.js',
    },
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'mjs', 'json'],
    transform: {
        '\\.mjs$': babelTransform,
    },
    transformIgnorePatterns: [
        `/node_modules/(?!(${transpiledPackages.join('|')}))`,
        '/node_modules/react-native-reanimated/plugin/',
        '/node_modules/@react-native/babel-preset/',
    ],
    collectCoverageFrom: [
        'src/shared/lib/**/*.{ts,tsx}',
        'src/shared/config/**/*.{ts,tsx}',
        'src/shared/utils/**/*.{ts,tsx}',
        '!src/**/*.d.ts',
        '!src/**/index.ts',
    ],
    coverageThreshold: {
        'src/shared/lib/**/*.{ts,tsx}': {
            statements: 20,
            branches: 15,
            functions: 20,
            lines: 20,
        },
    },
};

module.exports = config;
