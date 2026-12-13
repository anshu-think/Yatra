export function attach(
  host: HTMLElement,
  options: { shape: string; kind: string }
): () => void;
export function retakeForRoute(): void;
export function lastSnapshotMs(): number | null;
