import { useState } from 'react';

export function useFloatingLabel(value: string | undefined) {
    const [isFocused, setFocused] = useState(false);
    const isFloating = isFocused || String(value ?? '').length > 0;

    return { isFloating, isFocused, setFocused };
}
