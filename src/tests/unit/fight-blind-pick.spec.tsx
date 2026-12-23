import { screen } from '@testing-library/react-native';

import { isSplitBlind } from '@/views/fight/lib/is-split-blind';

import { FightWhoYouGot } from '@/widgets/fight-who-you-got';

import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const BLIND_LINE = 'Blind pick on · split shows after you lock in';
const SPLIT = { leftPercent: 72, rightPercent: 28, totalPicks: 412 };

function renderSplit(blind: boolean) {
    return renderWithProviders(
        <FightWhoYouGot
            fighterNames={['Nurlanova', 'Castillo']}
            split={SPLIT}
            blind={blind}
            splitStatus="ready"
            onRetrySplit={() => {}}
            lockAt={null}
            locked={false}
            now={0}
            canPredict
        />,
    );
}

describe('Fight screen blind pick', () => {
    it('hides the split while blind pick is on, picking is open and the bout has no pick', () => {
        expect(isSplitBlind({ blindPick: true, canPredict: true, picked: false })).toBe(true);
    });

    it('shows the split once the bout is picked, picking closes or the setting is off', () => {
        expect(isSplitBlind({ blindPick: true, canPredict: true, picked: true })).toBe(false);
        expect(isSplitBlind({ blindPick: true, canPredict: false, picked: false })).toBe(false);
        expect(isSplitBlind({ blindPick: false, canPredict: true, picked: false })).toBe(false);
    });

    it('draws the blind line in place of the community split', async () => {
        await renderSplit(true);

        expect(screen.getByText(BLIND_LINE)).toBeOnTheScreen();
        expect(screen.queryByText('412 picks')).toBeNull();
    });

    it('draws the community split when blind is off', async () => {
        await renderSplit(false);

        expect(screen.getByText('412 picks')).toBeOnTheScreen();
        expect(screen.queryByText(BLIND_LINE)).toBeNull();
    });
});
