export type ApiEnvelope<T> =
  | { success: true; data: T; path?: string; timestamp?: string }
  | T;

export function unwrap<T>(res: ApiEnvelope<T>): T {
  if (res && typeof res === 'object' && 'success' in res && 'data' in res) {
    return (res as any).data as T;
  }
  return res as T;
}
