import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const interactive = () => true;
const staticDocument = () => false;

// The server and the first hydration pass agree, even when scripts load slowly.
export function useInteractive() {
  return useSyncExternalStore(subscribe, interactive, staticDocument);
}
