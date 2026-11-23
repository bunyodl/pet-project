const NOT_AVAILABLE_STATUS = 404;

export type DeleteAccountFailure = 'unavailable' | 'failed';

export class DeleteAccountError extends Error {
    readonly failure: DeleteAccountFailure;

    constructor(status: number) {
        super('Account deletion failed');
        this.failure =
            status === NOT_AVAILABLE_STATUS ? 'unavailable' : 'failed';
    }
}
