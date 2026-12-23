import { fireEvent, render, screen } from '@testing-library/react-native';
import { type ComponentRef, createRef } from 'react';
import type { TextInput } from 'react-native';

import { TextField } from '@/shared/ui/text-field';

describe('TextField', () => {
    it('focuses from its label while the caller holds the same input in its own ref', async () => {
        const callerRef = createRef<ComponentRef<typeof TextInput>>();
        await render(<TextField ref={callerRef} label="Email" value="" onChangeText={jest.fn()} />);

        const input = callerRef.current;
        expect(input).not.toBeNull();
        if (input === null) {
            return;
        }
        const focus = jest.spyOn(input, 'focus');

        await fireEvent.press(screen.getByText('Email'));

        expect(focus).toHaveBeenCalledTimes(1);
    });
});
