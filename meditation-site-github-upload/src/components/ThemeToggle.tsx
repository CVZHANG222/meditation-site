type ThemeToggleProps = {
  theme: "light" | "dark";
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-lg text-ink shadow-sm transition hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-mist-50 dark:hover:bg-white/15"
      aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
      title={theme === "dark" ? "浅色模式" : "深色模式"}
    >
      {theme === "dark" ? "☼" : "☾"}
    </button>
  );
}
