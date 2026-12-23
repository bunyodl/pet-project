import { createContext } from 'react';

import type { FighterCardCopy } from '../types/fighter-card-copy.type';

export const FighterCardCopyContext = createContext<FighterCardCopy>('predict');
