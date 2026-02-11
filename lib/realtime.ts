type Listener = (event: string, payload: unknown) => void;
const listeners = new Set<Listener>();

export function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function publish(event: string, payload: unknown) {
  listeners.forEach((listener) => listener(event, payload));
}
