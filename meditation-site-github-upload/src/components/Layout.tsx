import type { ReactNode } from "react";
import type { AmbientSound, Page } from "../types/meditation";
import { BackgroundSoundToggle } from "./BackgroundSoundToggle";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { ThemeToggle } from "./ThemeToggle";

type LayoutProps = {
  children: ReactNode;
  currentPage: Page;
  onNavigate: (page: Page) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  sound: AmbientSound;
  onChangeSound: (sound: AmbientSound) => void;
};

export function Layout({
  children,
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  sound,
  onChangeSound,
}: LayoutProps) {
  return (
    <div className="min-h-screen bg-mist-50 text-ink transition-colors dark:bg-ink dark:text-mist-50">
      <Header
        currentPage={currentPage}
        onNavigate={onNavigate}
        theme={theme}
        onToggleTheme={onToggleTheme}
        sound={sound}
        onChangeSound={onChangeSound}
      />
      <main className="mx-auto max-w-6xl px-5 pb-28 pt-8 md:pb-16">{children}</main>
      <div className="fixed right-4 top-24 z-20 flex flex-col gap-3 md:hidden">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <BackgroundSoundToggle sound={sound} onChange={onChangeSound} />
      </div>
      <MobileNav currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}
