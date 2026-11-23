export function clampLevelProgress(levelProgress: number) {
    if (Number.isNaN(levelProgress)) {
        return 0;
    }

    if (levelProgress <= 1) {
        const ratioAsPercent = levelProgress * 100;
        return Math.min(100, Math.max(0, ratioAsPercent));
    }

    return Math.min(100, Math.max(0, levelProgress));
}
