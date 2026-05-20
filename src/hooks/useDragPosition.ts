import { useEffect, useState } from "react";

export type Pos = { x: number; y: number };

export function useDragPosition(id: string, initial: Pos) {
  const [pos, setPos] = useState<Pos>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`folder-${id}`);
      if (raw) setPos(JSON.parse(raw));
    } catch {
      // ignore
    }
    setHydrated(true);
  }, [id]);

  const save = (p: Pos) => {
    setPos(p);
    try {
      localStorage.setItem(`folder-${id}`, JSON.stringify(p));
    } catch {
      // ignore
    }
  };

  return { pos, save, hydrated };
}

export function resetAllFolderPositions() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("folder-"))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    // ignore
  }
}
