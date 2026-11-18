/**
 * Minimal Chrome DevTools Protocol session over the global WebSocket.
 * Events are kept until waitFor takes them.
 * @param {string} webSocketUrl
 */
export function connectCdp(webSocketUrl) {
    const socket = new WebSocket(webSocketUrl);
    const pending = new Map();
    const events = [];
    const listeners = [];
    let nextId = 1;

    socket.addEventListener('message', ({ data }) => {
        const message = JSON.parse(String(data));
        if (message.id !== undefined) {
            const call = pending.get(message.id);
            pending.delete(message.id);
            if (message.error) {
                call?.reject(
                    new Error(`${call.method}: ${message.error.message}`),
                );
            } else {
                call?.resolve(message.result);
            }
            return;
        }
        const index = listeners.findIndex(l => l.event === message.method);
        if (index === -1) {
            events.push(message);
        } else {
            listeners.splice(index, 1)[0].resolve(message.params);
        }
    });
    socket.addEventListener('close', () => {
        for (const call of pending.values()) {
            call.reject(new Error('Chrome closed the connection'));
        }
    });

    const opened = new Promise((resolve, reject) => {
        socket.addEventListener('open', resolve, { once: true });
        socket.addEventListener(
            'error',
            () => reject(new Error('Could not connect to Chrome')),
            { once: true },
        );
    });

    return opened.then(() => ({
        send(method, params = {}) {
            return new Promise((resolve, reject) => {
                const id = nextId++;
                pending.set(id, { method, resolve, reject });
                socket.send(JSON.stringify({ id, method, params }));
            });
        },
        waitFor(event) {
            const index = events.findIndex(e => e.method === event);
            if (index !== -1) {
                return Promise.resolve(events.splice(index, 1)[0].params);
            }
            return new Promise(resolve => listeners.push({ event, resolve }));
        },
        close() {
            socket.close();
        },
    }));
}
