/**
 * @jest-environment node
 */
/// <reference types="node" />
import { read } from '../helpers/architecture';
import { sourceFiles } from '../helpers/source-tree';

// Reanimated on the phone rejects what its web build accepts as a CSS string.
const predefinedTimingFunctions = [
    'linear',
    'ease',
    'ease-in',
    'ease-out',
    'ease-in-out',
    'step-start',
    'step-end',
];
const timeUnit = /^\d+(\.\d+)?(ms|s)$/;
const cssFunctionString = /['"`]\s*(cubic-bezier|steps|linear)\(/;
const timingFunctionString =
    /(?:animation|transition)TimingFunction:\s*'([^']*)'/g;
const timeString = /(?:animation|transition)(?:Duration|Delay):\s*'([^']*)'/g;

const appFiles = sourceFiles.filter(file => !file.startsWith('src/tests/'));

function matches(pattern: RegExp, text: string): string[] {
    return [...text.matchAll(pattern)].map(match => match[1] ?? '');
}

describe('architecture motion', () => {
    it('writes no CSS function string as a timing function', () => {
        const offenders = appFiles
            .filter(file => cssFunctionString.test(read(file)))
            .map(
                file =>
                    `${file}: use cubicBezier(), linear() or steps() from react-native-reanimated, not a CSS string`,
            );
        expect(offenders).toEqual([]);
    });

    it('uses only predefined names as timing function strings', () => {
        const offenders = appFiles.flatMap(file =>
            matches(timingFunctionString, read(file))
                .filter(value => !predefinedTimingFunctions.includes(value))
                .map(
                    value =>
                        `${file}: "${value}" is not one of ${predefinedTimingFunctions.join(', ')}`,
                ),
        );
        expect(offenders).toEqual([]);
    });

    it('writes durations and delays as numbers or ms/s strings', () => {
        const offenders = appFiles.flatMap(file =>
            matches(timeString, read(file))
                .filter(value => !timeUnit.test(value))
                .map(value => `${file}: "${value}" is not a number, ms or s`),
        );
        expect(offenders).toEqual([]);
    });
});
