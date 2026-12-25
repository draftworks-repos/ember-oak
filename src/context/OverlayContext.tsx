import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

interface OverlayContextValue {
  hasOpenOverlay: boolean;
  setOverlayOpen: (id: string, isOpen: boolean) => void;
}

const OverlayContext = createContext<OverlayContextValue>({
  hasOpenOverlay: false,
  setOverlayOpen: () => {},
});

export function OverlayProvider({ children }: { children: ReactNode }) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const setOverlayOpen = useCallback((id: string, isOpen: boolean) => {
    setOpenIds((prev) => {
      if (isOpen) {
        return prev.includes(id) ? prev : [...prev, id];
      }
      return prev.filter((item) => item !== id);
    });
  }, []);

  const value = useMemo(
    () => ({
      hasOpenOverlay: openIds.length > 0,
      setOverlayOpen,
    }),
    [openIds.length, setOverlayOpen]
  );

  return <OverlayContext.Provider value={value}>{children}</OverlayContext.Provider>;
}

export function useOverlay() {
  return useContext(OverlayContext);
}
