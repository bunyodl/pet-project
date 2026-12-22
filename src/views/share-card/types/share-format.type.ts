import type { SHARE_FORMATS } from '../config/share-card-copy';

export type ShareFormat = (typeof SHARE_FORMATS)[number]['value'];
