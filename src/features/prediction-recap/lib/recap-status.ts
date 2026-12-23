export type RecapStatus = 'loading' | 'error' | 'offline' | 'leave' | 'empty' | 'ready';

interface RecapStatusInput {
    signedOut: boolean;
    eventStatus: string | null | undefined;
    picksWaiting: boolean;
    picksError: boolean;
    picksPaused: boolean;
    detailsPending: boolean;
    fightCount: number;
}

function waitingStatus(picksError: boolean, picksPaused: boolean): RecapStatus {
    if (picksError) {
        return 'error';
    }
    return picksPaused ? 'offline' : 'loading';
}

export function recapStatus(input: RecapStatusInput): RecapStatus {
    const { eventStatus } = input;
    if (input.signedOut || (eventStatus && eventStatus !== 'finished')) {
        return 'leave';
    }
    if (input.picksWaiting) {
        return waitingStatus(input.picksError, input.picksPaused);
    }
    if (input.detailsPending) {
        return 'loading';
    }
    return input.fightCount === 0 ? 'empty' : 'ready';
}
