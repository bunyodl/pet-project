import { render, screen } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import { Text } from 'react-native';

import { AppProviders } from '@/app-shell/providers';

// The library's own Jest mock: its native module is not linked under Jest.
jest.mock('react-native-keyboard-controller', () =>
    require('react-native-keyboard-controller/jest'),
);

jest.mock('expo-font', () => ({
    ...jest.requireActual('expo-font'),
    useFonts: jest.fn(),
}));

const mockedUseFonts = jest.mocked(useFonts);

function renderApp() {
    return render(
        <AppProviders>
            <Text>child</Text>
        </AppProviders>,
    );
}

describe('AppProviders', () => {
    it('renders the children once the fonts have loaded', async () => {
        mockedUseFonts.mockReturnValue([true, null]);

        await renderApp();

        expect(screen.getByText('child')).toBeOnTheScreen();
    });

    it('renders nothing while the fonts are loading', async () => {
        mockedUseFonts.mockReturnValue([false, null]);

        await renderApp();

        expect(screen.queryByText('child')).not.toBeOnTheScreen();
    });

    it('renders the children with the system font when loading fails', async () => {
        const consoleError = jest
            .spyOn(console, 'error')
            .mockImplementation(() => {});
        mockedUseFonts.mockReturnValue([false, new Error('no font file')]);

        await renderApp();

        expect(screen.getByText('child')).toBeOnTheScreen();
        expect(consoleError).toHaveBeenCalledTimes(1);
        consoleError.mockRestore();
    });
});
