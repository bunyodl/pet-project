import { clampLevelProgress } from '@/entities/user/lib/clamp-level-progress';

describe('clampLevelProgress', () => {
    it.each([
        [Number.NaN, 0],
        [0.5, 50],
        [1, 100],
        [42, 42],
        [150, 100],
        [-3, 0],
    ])('turns %p into %p', (levelProgress, expected) => {
        expect(clampLevelProgress(levelProgress)).toBe(expected);
    });
});
