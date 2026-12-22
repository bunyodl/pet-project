import { createContext } from 'react';

import type { RiskRowSlot } from '../types/risk-row-slot.type';

export const RiskRowContext = createContext<RiskRowSlot | null>(null);
