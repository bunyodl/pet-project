export interface APIResponse<T> {
    code: number;
    message: string;
    data: T;
    timestamp: number;
}

export interface APIErrorResponse {
    code: number;
    message: string;
    data: {
        name: string;
        code: number;
        message: string;
        // A validation error (code 1002) nests its field errors here.
        data?: unknown;
    } | null;
    timestamp: number;
}
