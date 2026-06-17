import type { AmbientSound, Page } from "../types/meditation";
import { BackgroundSoundToggle } from "./BackgroundSoundToggle";
import { ThemeToggle } from "./ThemeToggle";

const navItems: Array<{ page: Page; label: string }> = [
  { page: "home", label: "首页" },
  { page: "timer", label: "计时器" },
  { page: "breathing", label: "呼吸" },
  { page: "courses", label: "课程" },
  { page: "about", label: "关于" },
];

type HeaderProps = {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  sound: AmbientSound;
  onChangeSound: (sound: AmbientSound) => void;
};

export function Header({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
  sound,
  onChangeSound,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-mist-50/85 backdrop-blur dark:border-white/10 dark:bg-ink/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="text-left"
          aria-label="返回首页"
        >
          <span className="block text-lg font-semibold tracking-normal text-ink dark:text-mist-50">
            静隅冥想
          </span>
          <span className="text-xs text-ink/55 dark:text-mist-100/60">安静练习空间</span>
        </button>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {navItems.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => onNavigate(item.page)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                currentPage === item.page
                  ? "bg-ink text-white dark:bg-mist-50 dark:text-ink"
                  : "text-ink/70 hover:bg-ink/5 dark:text-mist-100/70 dark:hover:bg-white/10"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <BackgroundSoundToggle sound={sound} onChange={onChangeSound} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
