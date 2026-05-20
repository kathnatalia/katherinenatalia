import { createContext, useContext } from "react";

export const ScrollRootContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

export function useScrollRoot() {
  return useContext(ScrollRootContext);
}
