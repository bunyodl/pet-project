import type { CaptureKind } from '../types/share-card.type';

export const CARD_SIZES: Record<CaptureKind, { width: number; height: number }> = {
    'scorecard-story': { width: 360, height: 640 },
    'scorecard-post': { width: 480, height: 480 },
    recap: { width: 360, height: 640 },
    achievement: { width: 360, height: 640 },
    wrapped: { width: 360, height: 640 },
};

export const EXPORT_WIDTH = 1080;

export const OFFSCREEN_LEFT = -10000;

export const ROUND_POINTS = 10;

export const ROOMY_ROUND_COUNT = 3;

export const ACHIEVEMENT_BADGE_SIZE = 168;

export const CAPTURE_FAILED = "Couldn't create the image. Try again.";

export const STORY_FOOTER = 'Score it yourself on Greyball';
