import type { APIErrorResponse } from '@/shared/types/api-response';

type ParamValue = string | number | boolean | null | undefined;
export type DefaultParams = Record<string, ParamValue | ParamValue[]>;

export interface RequestConfig<P = DefaultParams> extends RequestInit {
    params?: P;
    reportUnauthorized?: boolean;
    fetchImpl?: typeof fetch;
}

export interface ApiError extends Error {
    status: number;
    data?: APIErrorResponse;
}
