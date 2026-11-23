const MOCK_LATENCY_MS = 250;

export function withLatency<T>(data: T): Promise<T> {
    return new Promise(resolve =>
        setTimeout(() => resolve(data), MOCK_LATENCY_MS),
    );
}
