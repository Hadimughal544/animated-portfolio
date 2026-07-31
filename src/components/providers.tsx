"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll";
import { CustomCursor } from "@/components/motion/custom-cursor";
import { Preloader } from "@/components/motion/preloader";
import { ScrollProgressBar } from "@/components/motion/scroll-progress";
import { ImageProtection } from "@/components/image-protection";
import { MusicPlayer } from "@/components/music-player";
import { PageViewTracker } from "@/components/page-view-tracker";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          <ScrollProgressBar />
          <ImageProtection />
          <MusicPlayer />
          <PageViewTracker />
          {children}
          <Toaster theme="dark" position="bottom-right" richColors />
        </SmoothScrollProvider>
      </NextThemesProvider>
    </SessionProvider>
  );
}
