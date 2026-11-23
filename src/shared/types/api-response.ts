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
        data?: unknown;
    } | null;
    timestamp: number;
}
