import { create } from "zustand";
import { persist } from "zustand/middleware";

type UIState = {
  preloaderDone: boolean;
  setPreloaderDone: (v: boolean) => void;
  musicEnabled: boolean;
  toggleMusic: () => void;
  cursorLabel: string | null;
  setCursorLabel: (label: string | null) => void;
  protectImages: boolean;
  setProtectImages: (v: boolean) => void;
};

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      preloaderDone: false,
      setPreloaderDone: (v) => set({ preloaderDone: v }),
      musicEnabled: false,
      toggleMusic: () => set((s) => ({ musicEnabled: !s.musicEnabled })),
      cursorLabel: null,
      setCursorLabel: (label) => set({ cursorLabel: label }),
      protectImages: true,
      setProtectImages: (v) => set({ protectImages: v }),
    }),
    {
      name: "mh-ui",
      partialize: (s) => ({
        musicEnabled: s.musicEnabled,
        protectImages: s.protectImages,
      }),
    }
  )
);
